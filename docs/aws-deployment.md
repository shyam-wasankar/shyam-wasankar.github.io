# AWS deployment (learning project)

A second copy of this portfolio runs on AWS: a private S3 bucket behind a CloudFront
distribution, deployed by GitHub Actions through OIDC. **GitHub Pages stays the main, indexed
site** (https://shyam-wasankar.github.io); the AWS copy tells search engines not to index it.

- AWS copy: `AWS_CLOUDFRONT_URL` repository variable (a `https://<id>.cloudfront.net` address)
- Infrastructure as code: [`infra/portfolio-aws.yaml`](../infra/portfolio-aws.yaml) (CloudFormation)
- Pipeline: [`.github/workflows/aws-deploy.yml`](../.github/workflows/aws-deploy.yml)
- Scripts: [`scripts/aws/deploy-infra.sh`](../scripts/aws/deploy-infra.sh),
  [`scripts/aws/teardown.sh`](../scripts/aws/teardown.sh)
- Region: `ap-south-1` (Mumbai). CloudFront and IAM are global services.

## Architecture

```mermaid
flowchart LR
    dev([git push to main]) --> gh[GitHub repository]
    gh --> gha[GitHub Actions<br/>build + verify]
    gha -- "OIDC token<br/>(repo + main branch only)" --> sts[AWS STS]
    sts -- "short-lived credentials<br/>IAM deploy role" --> gha
    gha -- "aws s3 sync --delete" --> s3[(S3 bucket<br/>private, versioned,<br/>Block Public Access)]
    gha -- "CreateInvalidation<br/>(un-hashed files)" --> cf
    s3 -- "Origin Access Control<br/>(SigV4, this distribution only)" --> cf[CloudFront<br/>HTTPS *.cloudfront.net<br/>security headers + noindex]
    cf --> user([Visitor])
    gh -. "deploy.yml (unchanged)" .-> pages[GitHub Pages<br/>main indexed site]
```

## What the stack creates

Every resource that supports tags carries `Project=portfolio` (stack tag plus explicit tags).

| Resource | Purpose |
|---|---|
| S3 bucket | Holds the built site. Block Public Access (all four), versioning, SSE-S3 encryption, bucket-owner-enforced (no ACLs). Old versions expire after 7 days. |
| Bucket policy | Allows `s3:GetObject` only to `cloudfront.amazonaws.com` **for this distribution's ARN**; denies any non-HTTPS request. |
| Origin Access Control | CloudFront signs requests to the bucket with SigV4. |
| CloudFront distribution | Default `*.cloudfront.net` certificate, HTTP→HTTPS redirect, `index.html` root object, HTTP/2 + HTTP/3, compression, price class 200 (includes India). |
| 2 cache policies | `/assets/*`: 1 year. Everything else: honours `Cache-Control`, at most 1 hour at the edge. |
| Response headers policy | HSTS (1 year), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Robots-Tag: noindex`; removes `Server`, `x-amz-version-id` and `x-amz-server-side-encryption`. |
| GitHub OIDC provider | Trusts `token.actions.githubusercontent.com` with audience `sts.amazonaws.com`. |
| IAM deploy role | Assumable only by GitHub OIDC tokens whose `sub` is `repo:shyam-wasankar@337692742/shyam-wasankar.github.io@1488940846:ref:refs/heads/main` (main branch of this repo only). |
| AWS Budget | $20/month, email alerts at **$5** and **$20** of actual usage (credits excluded). |

## Decisions

**CloudFormation over Terraform.** AWS keeps the state, so there is no state file to store or
leak; the AWS CLI is the only tool needed; failed changes roll back automatically; and one
`delete-stack` removes everything, which matters for a time-limited Free plan account.

**Private bucket + Origin Access Control (OAC).** The bucket is never public and has no website
endpoint. CloudFront signs each request with SigV4 and the bucket policy accepts only that one
distribution (`AWS:SourceArn`), which prevents another CloudFront distribution from reading it
(confused deputy). OAC replaces the legacy Origin Access Identity and supports SSE-KMS and all
regions.

**OIDC instead of access keys.** GitHub Actions gets a signed, short-lived token per run and
exchanges it for 1-hour credentials. Nothing secret is stored in GitHub. The trust policy matches
the token's `sub` claim exactly, so forks, pull requests and other branches cannot assume the
role. This repository uses GitHub's **immutable subject** format
(`repo:<owner>@<owner-id>/<repo>@<repo-id>:ref:refs/heads/main`), so even a renamed account or a
re-created repository with the same name cannot assume the role; `deploy-infra.sh` reads the
current subject from the GitHub API. The role's policy is least privilege:

- `s3:ListBucket` on the bucket, `s3:GetObject/PutObject/DeleteObject` on its objects
- `cloudfront:CreateInvalidation` and `cloudfront:GetInvalidation` on this distribution only

The role ARN, bucket and distribution ID are repository **variables**, not secrets: none of them
grants access on its own.

**Caching.** Vite puts a content hash in every file name under `/assets/`, so those files are
uploaded with `Cache-Control: public, max-age=31536000, immutable` and cached for a year at the
edge. Everything else (`index.html`, `404.html`, `robots.txt`, `sitemap.xml`, icons, the resume)
gets `public, max-age=0, s-maxage=300, must-revalidate`: browsers always revalidate and CloudFront
keeps a copy for at most 5 minutes. Each deploy invalidates only those un-hashed paths
(well under the 1,000 free invalidation paths a month).

Upload order avoids broken pages during a deploy: new hashed assets first, then the HTML that
references them, then `--delete` removes stale files.

**Errors.** The site has no client-side routes, so unknown paths are **not** rewritten to
`index.html` with a 200 (that would make every bad URL look like a real page). Without
`s3:ListBucket`, S3 returns 403 for a missing key; CloudFront maps 403 and 404 to `/404.html`
with a real 404 status.

**SEO safety (noindex).** The AWS copy is a duplicate of the main site. It is built with the same
`VITE_SITE_URL`, so its canonical link, Open Graph URLs, JSON-LD and sitemap all point to GitHub
Pages, and every CloudFront response carries `X-Robots-Tag: noindex`.

**Cost.** Expected cost is $0: the traffic is far below CloudFront's always-free allowance (1 TB
and 10 million requests a month) and the bucket holds a few MB. The budget excludes credits, so
alerts fire on real usage even while Free plan credits pay for it.

## Deploying

One-time infrastructure (needs an AWS profile with admin rights and `gh` signed in):

```bash
AWS_PROFILE=shyam-cli scripts/aws/deploy-infra.sh <budget-alert-email>
```

This creates or updates the `portfolio-aws` stack and sets the repository variables
`AWS_DEPLOY_ROLE_ARN`, `AWS_S3_BUCKET`, `AWS_CLOUDFRONT_DISTRIBUTION_ID`, `AWS_CLOUDFRONT_URL`
and `AWS_REGION`. After that, every push to `main` (or a manual run of
**Deploy copy to AWS**) builds, verifies, uploads, invalidates and smoke-tests the copy.

Check it by hand:

```bash
curl -sI "$(gh variable get AWS_CLOUDFRONT_URL)/" | grep -iE '^(HTTP|x-robots-tag|strict-transport|x-frame|x-content-type|referrer-policy|cache-control|x-cache)'
```

Roll back a bad deploy: re-run the workflow on an earlier commit's revert, or restore previous
object versions in the bucket (versions are kept for 7 days).

## Free plan and credits

The account is on the AWS Free plan: $100 in credits and the plan closes 180 days after the
account was created. Check what is left:

```bash
aws freetier get-account-plan-state --region us-east-1 --profile shyam-cli
```

This prints the plan type, remaining credits and `accountPlanExpirationDate`. The console shows
the same under **Billing and Cost Management → Free tier** (and **Credits**). Usage so far this
month: **Billing → Bills**, or Cost Explorer.

## Teardown

Run this **before the Free plan ends** (or when the project is no longer needed):

```bash
AWS_PROFILE=shyam-cli scripts/aws/teardown.sh
```

It asks you to type the stack name, then:

1. Removes `AWS_DEPLOY_ROLE_ARN`, so the workflow skips and cannot refill the bucket.
2. Empties the versioned bucket: every object version and delete marker.
3. Deletes the CloudFormation stack: bucket, CloudFront distribution (takes 5–15 minutes to
   disable and delete), OAC, cache and headers policies, OIDC provider, IAM role and budget.
4. Removes the remaining repository variables.
5. Lists anything still tagged `Project=portfolio` (it should print nothing).

GitHub Pages and `deploy.yml` are not affected. To remove the AWS pipeline from the repository
as well, delete `.github/workflows/aws-deploy.yml`.
