# Technology: AWS

Constraints for code and definitions that run on or call Amazon Web Services:
- JavaScript code uses the AWS SDK v3: one `@aws-sdk/client-*` package per service and `client.send(new XCommand(input))`; the `aws-sdk` v2 package is not used.
- Every client gets its region from the `region` option or from `AWS_REGION`; no client is built without one.
- Clients take their credentials from the default credential provider chain, through an IAM role where the code runs on AWS; no access key is passed to a client constructor.
- IAM policies name the specific actions and resource ARNs the code uses; no statement allows `"Action": "*"` or a service wildcard such as `"s3:*"` on `"Resource": "*"`.
- S3 Block Public Access stays on for every bucket; private objects are shared through presigned URLs or a CloudFront distribution with origin access control.