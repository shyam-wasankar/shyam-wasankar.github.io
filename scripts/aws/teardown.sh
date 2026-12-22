#!/usr/bin/env bash
# Delete everything the AWS copy created: empties the versioned bucket (every object version and
# delete marker), deletes the CloudFormation stack (bucket, CloudFront, OAC, policies, OIDC
# provider, IAM role, budget) and removes the GitHub repository variables, which turns the
# AWS deploy workflow off. GitHub Pages is not touched.
#
# Usage: scripts/aws/teardown.sh [--yes]
# Env:   AWS_PROFILE (default: shyam-cli), AWS_REGION (default: ap-south-1),
#        STACK_NAME (default: portfolio-aws), GH_REPO (default: shyam-wasankar/shyam-wasankar.github.io)
set -euo pipefail

export AWS_PROFILE="${AWS_PROFILE:-shyam-cli}"
REGION="${AWS_REGION:-ap-south-1}"
STACK="${STACK_NAME:-portfolio-aws}"
REPO="${GH_REPO:-shyam-wasankar/shyam-wasankar.github.io}"

if ! aws cloudformation describe-stacks --region "$REGION" --stack-name "$STACK" >/dev/null 2>&1; then
  echo "Stack $STACK not found in $REGION; nothing to delete in AWS."
else
  BUCKET=$(aws cloudformation describe-stacks --region "$REGION" --stack-name "$STACK" \
    --query "Stacks[0].Outputs[?OutputKey=='BucketName'].OutputValue" --output text)
  ACCOUNT=$(aws sts get-caller-identity --query Account --output text)
  echo "This deletes stack '$STACK' in account $ACCOUNT ($REGION), including bucket '$BUCKET'"
  echo "and all its object versions. This cannot be undone."
  if [ "${1:-}" != "--yes" ]; then
    read -r -p "Type the stack name to confirm: " answer
    [ "$answer" = "$STACK" ] || { echo "Cancelled."; exit 1; }
  fi

  # Pause the deploy workflow first so a push cannot refill the bucket mid-teardown.
  gh variable delete AWS_DEPLOY_ROLE_ARN -R "$REPO" 2>/dev/null || true

  if [ -n "$BUCKET" ] && [ "$BUCKET" != "None" ]; then
    echo "Emptying s3://$BUCKET (all versions)..."
    while :; do
      batch=$(aws s3api list-object-versions --bucket "$BUCKET" --max-items 1000 --output json \
        --query '{Objects: [Versions[].{Key:Key,VersionId:VersionId}, DeleteMarkers[].{Key:Key,VersionId:VersionId}][]}')
      count=$(python3 -c 'import json,sys; print(len(json.load(sys.stdin)["Objects"] or []))' <<<"$batch")
      [ "$count" -gt 0 ] || break
      aws s3api delete-objects --bucket "$BUCKET" --delete "$batch" --output text --query 'length(Deleted)'
    done
  fi

  echo "Deleting stack $STACK (CloudFront deletion can take 5-15 minutes)..."
  aws cloudformation delete-stack --region "$REGION" --stack-name "$STACK"
  aws cloudformation wait stack-delete-complete --region "$REGION" --stack-name "$STACK"
  echo "Stack deleted."
fi

for v in AWS_DEPLOY_ROLE_ARN AWS_S3_BUCKET AWS_CLOUDFRONT_DISTRIBUTION_ID AWS_CLOUDFRONT_URL AWS_REGION; do
  gh variable delete "$v" -R "$REPO" 2>/dev/null && echo "Removed repo variable $v" || true
done

echo "Remaining resources tagged Project=portfolio (should be none):"
# us-east-1 lists global resources (CloudFront, IAM). Some accounts' organization policies block
# this search there; then check the CloudFormation console or the stack's resource list instead.
for r in "$REGION" us-east-1; do
  aws resourcegroupstaggingapi get-resources --region "$r" --tag-filters Key=Project,Values=portfolio \
    --query 'ResourceTagMappingList[].ResourceARN' --output text 2>/dev/null \
    || echo "(tag search not allowed in $r)"
done
