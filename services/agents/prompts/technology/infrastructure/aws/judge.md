# Technology: AWS review

Code and definitions that use Amazon Web Services are defective when:
- they import the `aws-sdk` v2 package, or call a service other than through a v3 client and `client.send`;
- a client is built with no region from its `region` option or from `AWS_REGION`;
- an access key is passed to a client constructor or written in the code;
- an IAM policy allows `"Action": "*"` or a service wildcard on `"Resource": "*"`, or grants actions or resources the code does not use;
- a bucket turns S3 Block Public Access off, or private objects are reachable other than by presigned URLs or a CloudFront distribution with origin access control.
