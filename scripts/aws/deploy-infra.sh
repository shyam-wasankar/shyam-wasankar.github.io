#!/usr/bin/env bash
# Create or update the AWS copy's infrastructure (CloudFormation stack) and point the
# GitHub Actions workflow at it by setting repository variables.
#
# Usage: scripts/aws/deploy-infra.sh <budget-alert-email>
# Env:   AWS_PROFILE (default: shyam-cli), AWS_REGION (default: ap-south-1),
#        STACK_NAME (default: portfolio-aws), GH_REPO (default: shyam-wasankar/shyam-wasankar.github.io)
# The email is passed to CloudFormation only; it is never written to the repository.
set -euo pipefail

EMAIL="${1:?usage: $0 <budget-alert-email>}"
export AWS_PROFILE="${AWS_PROFILE:-shyam-cli}"
REGION="${AWS_REGION:-ap-south-1}"
STACK="${STACK_NAME:-portfolio-aws}"
REPO="${GH_REPO:-shyam-wasankar/shyam-wasankar.github.io}"
TEMPLATE="$(dirname "$0")/../../infra/portfolio-aws.yaml"

# Subject the repository's OIDC tokens carry, e.g. repo:owner@123/name@456 with immutable
# subjects (the repository default here) or repo:owner/name with the classic format.
SUBJECT_PREFIX=$(gh api "repos/$REPO/actions/oidc/customization/sub" --jq '.sub_claim_prefix // empty' 2>/dev/null || true)
SUBJECT_PREFIX="${SUBJECT_PREFIX:-repo:$REPO}"
echo "GitHub OIDC subject: ${SUBJECT_PREFIX}:ref:refs/heads/main"

echo "Account: $(aws sts get-caller-identity --query Account --output text)  Region: $REGION  Stack: $STACK"

aws cloudformation deploy \
  --region "$REGION" \
  --stack-name "$STACK" \
  --template-file "$TEMPLATE" \
  --capabilities CAPABILITY_IAM \
  --parameter-overrides "BudgetAlertEmail=$EMAIL" "GitHubSubjectPrefix=$SUBJECT_PREFIX" \
  --tags Project=portfolio \
  --no-fail-on-empty-changeset

out() {
  aws cloudformation describe-stacks --region "$REGION" --stack-name "$STACK" \
    --query "Stacks[0].Outputs[?OutputKey=='$1'].OutputValue" --output text
}

gh variable set AWS_DEPLOY_ROLE_ARN            -R "$REPO" --body "$(out DeployRoleArn)"
gh variable set AWS_S3_BUCKET                  -R "$REPO" --body "$(out BucketName)"
gh variable set AWS_CLOUDFRONT_DISTRIBUTION_ID -R "$REPO" --body "$(out DistributionId)"
gh variable set AWS_CLOUDFRONT_URL             -R "$REPO" --body "$(out SiteUrl)"
gh variable set AWS_REGION                     -R "$REPO" --body "$REGION"

echo "Done. Site URL: $(out SiteUrl)"
