# Technology: AWS

Constraints for code and definitions that use Amazon Web Services:
- JavaScript calls go through the AWS SDK v3, with a separate `@aws-sdk/client-*` package for each service and `client.send(new XCommand(input))`; the v2 `aws-sdk` package stays out.
- Each client receives a region, from its `region` option or from `AWS_REGION`; none is constructed without it.
- Credentials come from the default credential provider chain, via an IAM role when the code runs on AWS; access keys are never handed to a client constructor.
- An IAM policy lists the exact actions and resource ARNs the code needs; no statement grants `"Action": "*"`, or a service wildcard like `"s3:*"`, on `"Resource": "*"`.
- Every bucket keeps S3 Block Public Access on; private objects reach readers by presigned URLs or by a CloudFront distribution with origin access control.