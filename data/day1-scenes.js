// Day 1 animated scenes, keyed by flowchart node id (see data/day1.js).
// Each scene is a small network-style diagram drawn by index.html:
//   nodes  - icons on a 360-wide canvas (x, y = icon centre)
//   groups - labelled boxes drawn behind the icons (accounts, OUs, VPCs)
//   links  - lines between nodes; "gate" puts a check box (SCP, policy) on the line;
//            "quiet: true" draws a dashed line that never carries traffic
//   steps  - played in order: dots move along a link
//            kind: "req" (blue, going out), "reply" (green, coming back), "deny" (red, refused)
//            dir: 1 = from -> to, -1 = to -> from
//            stop: "gate" ends at the gate, start: "gate" begins at it
//            gate: "pass" | "deny" | "check" sets how the gate looks for that step
//   caption - shown instead of steps when the concept has no traffic
// Every path below was checked against the AWS documentation page in `source`.
// Lesson wording stays in day1.js; nothing here changes it.
(function () {
window.SCENES = window.SCENES || {};
Object.assign(window.SCENES, {
  // ---------------------------------------------------------------- Lesson 1
  "who-1": {
    title: "Root user sign-in with MFA",
    source: "https://docs.aws.amazon.com/console/signin/root-user-def",
    h: 150,
    nodes: [
      { id: "app", icon: "phone", label: "MFA app", sub: "shows the code", x: 45, y: 60 },
      { id: "owner", icon: "user", label: "Account owner", sub: "root user", x: 150, y: 60 },
      { id: "signin", icon: "signin", tone: "aws", label: "AWS sign-in", sub: "root email login", x: 300, y: 60 }
    ],
    links: [
      { id: "code", from: "app", to: "owner", quiet: true },
      { id: "l1", from: "owner", to: "signin" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Owner enters the root email, then the password." },
      { link: "l1", dir: 1, kind: "req", text: "Owner adds the MFA code, the second check." },
      { link: "l1", dir: -1, kind: "reply", text: "Both checks pass, so the console opens." }
    ]
  },
  "who-2": {
    title: "Each person signs in with their own IAM user",
    source: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_users_sign-in.html",
    h: 210,
    groups: [{ label: "Account 123456789012", x: 180, y: 30, w: 170, h: 150 }],
    nodes: [
      { id: "sam", icon: "user", label: "Sam", sub: "user sam-dev", x: 55, y: 50 },
      { id: "ana", icon: "user", label: "Ana", sub: "user ana-ops", x: 55, y: 150 },
      { id: "signin", icon: "signin", tone: "aws", label: "Account sign-in", sub: "", x: 265, y: 95 }
    ],
    links: [
      { id: "l1", from: "sam", to: "signin" },
      { id: "l2", from: "ana", to: "signin" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Sam sends the account ID, the user name sam-dev and Sam's own password." },
      { link: "l1", dir: -1, kind: "reply", text: "Console opens with only the permissions attached to sam-dev." },
      { link: "l2", dir: 1, kind: "req", text: "Ana signs in with a separate user, ana-ops, and a separate password." },
      { link: "l2", dir: -1, kind: "reply", text: "Logs can now tell Sam's actions apart from Ana's." }
    ]
  },
  "who-3": {
    title: "A group shares one policy",
    source: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html",
    h: 170,
    groups: [{ id: "grp", label: "IAM group: analysts", x: 12, y: 28, w: 236, h: 120 }],
    nodes: [
      { id: "u1", icon: "user", label: "Analyst 1", x: 55, y: 82 },
      { id: "u2", icon: "user", label: "Analyst 2", x: 130, y: 82 },
      { id: "u3", icon: "user", label: "Analyst 3", x: 205, y: 82 },
      { id: "pol", icon: "policy", tone: "aws", label: "Read-only", sub: "policy", x: 315, y: 82 }
    ],
    links: [{ id: "l1", from: "pol", to: "grp", quiet: true }],
    caption: "No traffic in this step. The read-only policy is attached once, to the group, and every user in it gets it."
  },
  "who-4": {
    title: "EC2 uses a role instead of saved keys",
    source: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-metadata-security-credentials.html",
    h: 240,
    nodes: [
      { id: "ec2", icon: "server", tone: "aws", label: "EC2 instance", sub: "role app-s3-writer", x: 180, y: 50 },
      { id: "imds", icon: "info", tone: "aws", label: "Instance metadata", sub: "role credentials", x: 60, y: 175 },
      { id: "s3", icon: "bucket", tone: "aws", label: "S3 bucket", sub: "", x: 300, y: 175 }
    ],
    links: [
      { id: "l1", from: "ec2", to: "imds" },
      { id: "l2", from: "ec2", to: "s3" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "The app on EC2 asks instance metadata for the role's credentials." },
      { link: "l1", dir: -1, kind: "reply", text: "It gets temporary credentials, which AWS rotates automatically." },
      { link: "l2", dir: 1, kind: "req", text: "The app uploads a file, signed with those temporary credentials." },
      { link: "l2", dir: -1, kind: "reply", text: "S3 saves the file. No access key was ever stored on disk." }
    ]
  },
  "who-5": {
    title: "A Condition decides if the Allow matches",
    source: "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html",
    h: 225,
    nodes: [
      { id: "office", icon: "laptop", label: "Office laptop", sub: "203.0.113.25", x: 55, y: 50 },
      { id: "home", icon: "laptop", label: "Home laptop", sub: "198.51.100.7", x: 55, y: 160 },
      { id: "s3", icon: "bucket", tone: "aws", label: "S3 bucket", sub: "docs-123456789012", x: 300, y: 105 }
    ],
    links: [
      { id: "l1", from: "office", to: "s3", gate: "Policy" },
      { id: "l2", from: "home", to: "s3", gate: "Policy" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", gate: "pass", text: "s3:GetObject from 203.0.113.25. The IP fits the Condition, so the Allow matches." },
      { link: "l1", dir: -1, kind: "reply", text: "The object comes back." },
      { link: "l2", dir: 1, kind: "req", stop: "gate", gate: "deny", text: "Same request from 198.51.100.7. The IP is outside 203.0.113.0/24." },
      { link: "l2", dir: -1, kind: "deny", start: "gate", text: "Denied: the statement doesn't match, so there's no Allow." }
    ]
  },
  "who-6": {
    title: "Access keys sign every CLI request",
    source: "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html",
    h: 225,
    nodes: [
      { id: "you", icon: "laptop", label: "Your laptop", sub: "aws s3 ls", x: 55, y: 50 },
      { id: "thief", icon: "unknown", tone: "risk", label: "Someone else", sub: "has your leaked key", x: 55, y: 160 },
      { id: "api", icon: "cloud", tone: "aws", label: "AWS API", sub: "Amazon S3", x: 300, y: 105 }
    ],
    links: [
      { id: "l1", from: "you", to: "api" },
      { id: "l2", from: "thief", to: "api" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "The CLI signs the request with your access key." },
      { link: "l1", dir: -1, kind: "reply", text: "AWS checks the signature and returns your bucket list." },
      { link: "l2", dir: 1, kind: "req", text: "Someone with a copy of the key sends a request from anywhere." },
      { link: "l2", dir: -1, kind: "reply", text: "The signature is valid, so AWS answers them too. Protect and rotate keys." }
    ]
  },
  "who-7": {
    title: "One portal for many accounts",
    source: "https://docs.aws.amazon.com/signin/latest/userguide/iam-id-center-sign-in-tutorial.html",
    h: 225,
    nodes: [
      { id: "emp", icon: "user", label: "Employee", sub: "", x: 50, y: 105 },
      { id: "portal", icon: "portal", tone: "aws", label: "AWS access portal", sub: "IAM Identity Center", x: 180, y: 105 },
      { id: "a1", icon: "account", tone: "aws", label: "Account", sub: "123456789012", x: 310, y: 45 },
      { id: "a2", icon: "account", tone: "aws", label: "Account", sub: "111122223333", x: 310, y: 165 }
    ],
    links: [
      { id: "l1", from: "emp", to: "portal" },
      { id: "l2", from: "portal", to: "a1" },
      { id: "l3", from: "portal", to: "a2" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "The employee signs in once to the AWS access portal." },
      { link: "l1", dir: -1, kind: "reply", text: "The portal lists the accounts and roles assigned to them." },
      { link: "l1", dir: 1, kind: "req", text: "They choose the ReadOnly role for account 123456789012." },
      { link: "l2", dir: 1, kind: "req", text: "A short-lived ReadOnly session opens the console in that account." }
    ]
  },
  "who-8": {
    title: "SAML federation into the console",
    source: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_enable-console-saml.html",
    h: 235,
    nodes: [
      { id: "emp", icon: "user", label: "Employee", sub: "browser", x: 55, y: 110 },
      { id: "idp", icon: "idp", label: "Company IdP", sub: "for example Okta", x: 185, y: 40 },
      { id: "signin", icon: "signin", tone: "aws", label: "AWS sign-in", sub: "gets temp credentials", x: 185, y: 180 },
      { id: "console", icon: "console", tone: "aws", label: "AWS console", sub: "111122223333", x: 310, y: 110 }
    ],
    links: [
      { id: "l1", from: "emp", to: "idp" },
      { id: "l2", from: "emp", to: "signin" },
      { id: "l3", from: "emp", to: "console" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "The employee signs in with their company login at the IdP." },
      { link: "l1", dir: -1, kind: "reply", text: "The IdP sends back a SAML assertion that says who they are." },
      { link: "l2", dir: 1, kind: "req", text: "The browser posts the SAML assertion to AWS sign-in." },
      { link: "l2", dir: -1, kind: "reply", text: "AWS gets temporary credentials for the role and sends back a console sign-in link." },
      { link: "l3", dir: 1, kind: "req", text: "The browser follows the link to the console." },
      { link: "l3", dir: -1, kind: "reply", text: "Console opens as the role. No IAM user password was used." }
    ]
  },

  // ---------------------------------------------------------------- Lesson 2
  "ev-1": evalScene("check", "A request arrives. AWS gathers every policy that applies to it."),
  "ev-2": evalScene("check", "First check: does any matching policy say Deny?"),
  "ev-3": evalScene("check", "No Deny found. Next check: does any policy say Allow?"),
  "ev-allow": evalScene("allow"),
  "ev-deny": evalScene("deny"),

  // ---------------------------------------------------------------- Lesson 3
  "org-1": {
    title: "One organization, many accounts",
    source: "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html",
    h: 235,
    groups: [{ label: "Organization: Acme", x: 12, y: 8, w: 336, h: 215 }],
    nodes: [
      { id: "mgmt", icon: "org", tone: "aws", label: "Management account", sub: "111111111111", x: 180, y: 58 },
      { id: "m1", icon: "account", tone: "aws", label: "Member account", sub: "222222222222", x: 95, y: 160 },
      { id: "m2", icon: "account", tone: "aws", label: "Member account", sub: "333333333333", x: 265, y: 160 }
    ],
    links: [
      { id: "l1", from: "mgmt", to: "m1", quiet: true },
      { id: "l2", from: "mgmt", to: "m2", quiet: true }
    ],
    caption: "No traffic in this step. The management account created the organization and pays for the member accounts."
  },
  "org-2": {
    title: "An SCP on an OU covers what's inside",
    source: "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html",
    h: 190,
    groups: [{ id: "prod", label: "OU: prod", x: 130, y: 25, w: 220, h: 140 }],
    nodes: [
      { id: "root", icon: "org", tone: "aws", label: "Root", sub: "of the org", x: 50, y: 85 },
      { id: "scp", icon: "policy", tone: "warn", label: "SCP", sub: "deny S3 delete", x: 185, y: 85 },
      { id: "acct", icon: "account", tone: "aws", label: "Account", sub: "222222222222", x: 295, y: 85 }
    ],
    links: [
      { id: "l1", from: "root", to: "prod", quiet: true },
      { id: "l2", from: "scp", to: "acct", quiet: true }
    ],
    caption: "No traffic in this step. prod sits under the root, and its SCP applies to every account and OU inside prod."
  },
  "org-3": {
    title: "An SCP caps what IAM can allow",
    source: "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html",
    h: 175,
    groups: [{ label: "Account 222222222222, in dev-ou", x: 12, y: 22, w: 336, h: 135 }],
    nodes: [
      { id: "user", icon: "user", label: "IAM user", sub: "IAM allows ec2:*", x: 65, y: 90 },
      { id: "ec2", icon: "server", tone: "aws", label: "Amazon EC2", sub: "RunInstances", x: 295, y: 90 }
    ],
    links: [{ id: "l1", from: "user", to: "ec2", gate: "SCP" }],
    steps: [
      { link: "l1", dir: 1, kind: "req", stop: "gate", gate: "deny", text: "The user calls ec2:RunInstances. Their IAM policy allows it." },
      { link: "l1", dir: -1, kind: "deny", start: "gate", text: "Blocked: the SCP on dev-ou denies ec2:*, and the SCP wins." }
    ]
  },
  "org-4": {
    title: "SCPs skip the management account",
    source: "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html",
    h: 225,
    nodes: [
      { id: "mem", icon: "user", label: "Member user", sub: "222222222222", x: 55, y: 50 },
      { id: "mgmt", icon: "user", label: "Management user", sub: "111111111111", x: 55, y: 160 },
      { id: "s3", icon: "bucket", tone: "aws", label: "Amazon S3", sub: "DeleteBucket", x: 300, y: 105 }
    ],
    links: [
      { id: "l1", from: "mem", to: "s3", gate: "SCP" },
      { id: "l2", from: "mgmt", to: "s3" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", stop: "gate", gate: "deny", text: "A member account calls s3:DeleteBucket." },
      { link: "l1", dir: -1, kind: "deny", start: "gate", text: "Blocked by the SCP attached to the org root." },
      { link: "l2", dir: 1, kind: "req", text: "The same call from the management account. No SCP check on this path." },
      { link: "l2", dir: -1, kind: "reply", text: "Allowed if its own IAM policies allow it. SCPs never apply here." }
    ]
  },
  "org-5": {
    title: "An SCP can stop a member root user",
    source: "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_best-practices_member-acct.html",
    h: 160,
    nodes: [
      { id: "root", icon: "user", tone: "warn", label: "Member root user", sub: "222222222222", x: 60, y: 70 },
      { id: "api", icon: "cloud", tone: "aws", label: "AWS API", sub: "root API call", x: 300, y: 70 }
    ],
    links: [{ id: "l1", from: "root", to: "api", gate: "SCP" }],
    steps: [
      { link: "l1", dir: 1, kind: "req", stop: "gate", gate: "deny", text: "The root user of a member account makes an API call." },
      { link: "l1", dir: -1, kind: "deny", start: "gate", text: "Denied by the SCP that matches arn:aws:iam::*:root." }
    ]
  },
  "org-6": {
    title: "A boundary caps one role",
    source: "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html",
    h: 230,
    groups: [{ label: "Account 333333333333", x: 12, y: 10, w: 336, h: 205 }],
    nodes: [
      { id: "role", icon: "role", tone: "aws", label: "dev-role", sub: "has DevBoundary", x: 60, y: 110 },
      { id: "s3", icon: "bucket", tone: "aws", label: "Amazon S3", sub: "GetObject", x: 295, y: 55 },
      { id: "iam", icon: "shield", tone: "aws", label: "IAM", sub: "CreateUser", x: 295, y: 160 }
    ],
    links: [
      { id: "l1", from: "role", to: "s3", gate: "Boundary" },
      { id: "l2", from: "role", to: "iam", gate: "Boundary" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", gate: "pass", text: "dev-role calls s3:GetObject. The boundary allows s3:*." },
      { link: "l1", dir: -1, kind: "reply", text: "Allowed, as long as its identity policy allows it too." },
      { link: "l2", dir: 1, kind: "req", stop: "gate", gate: "deny", text: "dev-role calls iam:CreateUser." },
      { link: "l2", dir: -1, kind: "deny", start: "gate", text: "Blocked: the boundary doesn't allow it, whatever the identity policy says." }
    ]
  },
  "org-7": {
    title: "Control Tower collects logs in one account",
    source: "https://docs.aws.amazon.com/controltower/latest/userguide/what-shared.html",
    h: 300,
    groups: [{ label: "Landing zone", x: 12, y: 8, w: 336, h: 282 }],
    nodes: [
      { id: "mgmt", icon: "tower", tone: "aws", label: "Management", sub: "111111111111", x: 65, y: 55 },
      { id: "audit", icon: "account", tone: "aws", label: "Audit", sub: "444444444444", x: 65, y: 148 },
      { id: "work", icon: "account", tone: "aws", label: "Member account", sub: "", x: 65, y: 241 },
      { id: "logs", icon: "logs", tone: "aws", label: "Log Archive", sub: "555555555555", x: 285, y: 148 }
    ],
    links: [
      { id: "l1", from: "mgmt", to: "logs" },
      { id: "l2", from: "audit", to: "logs" },
      { id: "l3", from: "work", to: "logs" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "API activity and resource configuration logs flow to Log Archive." },
      { link: "l2", dir: 1, kind: "req", text: "The Audit account's logs land there too." },
      { link: "l3", dir: 1, kind: "req", text: "So do the logs of every other account in the landing zone." }
    ]
  },

  // ---------------------------------------------------------------- Lesson 4
  "kms-1": {
    title: "KMS encrypts, the key stays inside",
    source: "https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html",
    h: 150,
    nodes: [
      { id: "app", icon: "server", label: "App", sub: "123456789012", x: 60, y: 60 },
      { id: "kms", icon: "key", tone: "aws", label: "AWS KMS", sub: "alias/app-key", x: 300, y: 60 }
    ],
    links: [{ id: "l1", from: "app", to: "kms" }],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "The app asks KMS to encrypt a 200-byte database password with alias/app-key." },
      { link: "l1", dir: -1, kind: "reply", text: "Only the encrypted text comes back. The key itself stays in KMS." }
    ]
  },
  "kms-2": {
    title: "Three kinds of KMS key",
    source: "https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html",
    h: 240,
    groups: [{ label: "Account 123456789012", x: 6, y: 22, w: 170, h: 208 }],
    nodes: [
      { id: "cmk", icon: "key", tone: "aws", label: "Customer managed", sub: "alias/finance-data", x: 91, y: 70 },
      { id: "awsm", icon: "key", label: "AWS managed", sub: "aws/s3", x: 91, y: 160 },
      { id: "owned", icon: "key", label: "AWS owned", sub: "not in your account", x: 280, y: 115 }
    ],
    links: [],
    caption: "No traffic in this step. You control the customer managed key and its policy. An AWS service controls aws/s3. AWS owned keys sit outside your account."
  },
  "kms-3": {
    title: "Envelope encryption with a data key",
    source: "https://docs.aws.amazon.com/kms/latest/developerguide/data-keys.html",
    h: 240,
    nodes: [
      { id: "app", icon: "server", label: "App server", sub: "123456789012", x: 180, y: 50 },
      { id: "kms", icon: "key", tone: "aws", label: "AWS KMS", sub: "your KMS key", x: 60, y: 175 },
      { id: "store", icon: "bucket", tone: "aws", label: "Backup storage", sub: "2 GB backup", x: 300, y: 175 }
    ],
    links: [
      { id: "l1", from: "app", to: "kms" },
      { id: "l2", from: "app", to: "store" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "The app calls GenerateDataKey." },
      { link: "l1", dir: -1, kind: "reply", text: "KMS returns a plaintext data key and a copy encrypted under the KMS key." },
      { link: "l2", dir: 1, kind: "req", text: "The app encrypts the backup itself, erases the plaintext key, and stores the encrypted key with the backup." },
      { link: "l1", dir: 1, kind: "req", text: "Later, to read it, the app sends the encrypted data key to KMS Decrypt." },
      { link: "l1", dir: -1, kind: "reply", text: "The plaintext data key comes back, and the app decrypts the backup locally." }
    ]
  },
  "kms-4": {
    title: "Cross-account use needs two yeses",
    source: "https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html",
    h: 150,
    nodes: [
      { id: "role", icon: "role", tone: "aws", label: "report-reader", sub: "role, 111122223333", x: 60, y: 60 },
      { id: "key", icon: "key", tone: "aws", label: "alias/finance-data", sub: "key, 123456789012", x: 300, y: 60 }
    ],
    links: [{ id: "l1", from: "role", to: "key", gate: "Key policy" }],
    steps: [
      { link: "l1", dir: 1, kind: "req", gate: "pass", text: "The role calls kms:Decrypt. The key policy allows it, and the role's IAM policy in 111122223333 does too." },
      { link: "l1", dir: -1, kind: "reply", text: "Decrypted. Without either policy, the call would fail." }
    ]
  },
  "kms-5": {
    title: "CloudHSM lives in your VPC",
    source: "https://docs.aws.amazon.com/cloudhsm/latest/userguide/cluster-architecture.html",
    h: 248,
    groups: [
      { label: "VPC vpc-0a1b2c3d", x: 12, y: 8, w: 336, h: 232 },
      { label: "Subnet, AZ a", x: 150, y: 26, w: 190, h: 96 },
      { label: "Subnet, AZ b", x: 150, y: 134, w: 190, h: 96 }
    ],
    nodes: [
      { id: "client", icon: "server", label: "Client instance", sub: "CloudHSM client", x: 65, y: 170 },
      { id: "h1", icon: "hsm", tone: "aws", label: "HSM", sub: "network interface", x: 282, y: 62 },
      { id: "h2", icon: "hsm", tone: "aws", label: "HSM", sub: "network interface", x: 282, y: 170 }
    ],
    links: [
      { id: "l1", from: "client", to: "h1" },
      { id: "l2", from: "client", to: "h2" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "The client talks to an HSM through its network interface in your subnet." },
      { link: "l1", dir: -1, kind: "reply", text: "The HSM does the key work. Your team manages its users and keys, not IAM." },
      { link: "l2", dir: 1, kind: "req", text: "A second HSM in another Availability Zone can take requests too." },
      { link: "l2", dir: -1, kind: "reply", text: "If one zone is down, the cluster keeps working." }
    ]
  },
  "kms-6": {
    title: "Apps fetch the password, rotation changes it",
    source: "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_managed.html",
    h: 240,
    nodes: [
      { id: "sm", icon: "lock", tone: "aws", label: "Secrets Manager", sub: "prod/orders-db", x: 180, y: 50 },
      { id: "app", icon: "server", label: "App", sub: "", x: 60, y: 175 },
      { id: "rds", icon: "database", tone: "aws", label: "RDS database", sub: "master user", x: 300, y: 175 }
    ],
    links: [
      { id: "l1", from: "sm", to: "rds" },
      { id: "l2", from: "app", to: "sm" },
      { id: "l3", from: "app", to: "rds" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Managed rotation sets a new password on the database and in the secret, with no Lambda function." },
      { link: "l2", dir: 1, kind: "req", text: "The app asks Secrets Manager for prod/orders-db." },
      { link: "l2", dir: -1, kind: "reply", text: "It gets the current password." },
      { link: "l3", dir: 1, kind: "req", text: "The app connects to the database with it." },
      { link: "l3", dir: -1, kind: "reply", text: "Connected, and no password was written in the app's code." }
    ]
  },
  "kms-7": {
    title: "Parameter Store decrypts SecureString with KMS",
    source: "https://docs.aws.amazon.com/kms/latest/developerguide/services-parameter-store.html",
    h: 160,
    nodes: [
      { id: "app", icon: "server", label: "App", sub: "", x: 55, y: 65 },
      { id: "ps", icon: "params", tone: "aws", label: "Parameter Store", sub: "/prod/orders/...", x: 180, y: 65 },
      { id: "kms", icon: "key", tone: "aws", label: "AWS KMS", sub: "", x: 305, y: 65 }
    ],
    links: [
      { id: "l1", from: "app", to: "ps" },
      { id: "l2", from: "ps", to: "kms" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "The app gets /prod/orders/api-endpoint, a String." },
      { link: "l1", dir: -1, kind: "reply", text: "The value comes straight back." },
      { link: "l1", dir: 1, kind: "req", text: "Next it gets /prod/orders/license-key, a SecureString, with decryption on." },
      { link: "l2", dir: 1, kind: "req", text: "Parameter Store calls KMS Decrypt for the app." },
      { link: "l2", dir: -1, kind: "reply", text: "KMS decrypts the value." },
      { link: "l1", dir: -1, kind: "reply", text: "The app receives the license key in plain text." }
    ]
  },
  "kms-8": {
    title: "One certificate per Region",
    source: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html",
    h: 240,
    nodes: [
      { id: "users", icon: "user", label: "Visitors", sub: "shop.example.com", x: 55, y: 110 },
      { id: "cf", icon: "cdn", tone: "aws", label: "CloudFront", sub: "", x: 180, y: 45 },
      { id: "alb", icon: "lb", tone: "aws", label: "Load balancer", sub: "ap-southeast-1", x: 180, y: 175 },
      { id: "c1", icon: "cert", tone: "aws", label: "Certificate", sub: "ACM, us-east-1", x: 310, y: 45 },
      { id: "c2", icon: "cert", tone: "aws", label: "Certificate", sub: "ACM, ap-southeast-1", x: 310, y: 175 }
    ],
    links: [
      { id: "l1", from: "users", to: "cf" },
      { id: "l2", from: "users", to: "alb" },
      { id: "q1", from: "c1", to: "cf", quiet: true },
      { id: "q2", from: "c2", to: "alb", quiet: true }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "A visitor opens shop.example.com over HTTPS through CloudFront." },
      { link: "l1", dir: -1, kind: "reply", text: "CloudFront uses the certificate requested in us-east-1, the Region it requires." },
      { link: "l2", dir: 1, kind: "req", text: "Another visitor reaches the load balancer in ap-southeast-1." },
      { link: "l2", dir: -1, kind: "reply", text: "It uses a separate certificate from its own Region." }
    ]
  }
});

// Lesson 2 uses one picture with a different ending per box.
function evalScene(mode, text) {
  const base = {
    title: "IAM checks the request before S3 sees it",
    source: "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html",
    h: 150,
    nodes: [
      { id: "caller", icon: "user", label: "Caller", sub: "111122223333", x: 55, y: 65 },
      { id: "s3", icon: "bucket", tone: "aws", label: "S3 bucket", sub: "reports-111122223333", x: 305, y: 65 }
    ],
    links: [{ id: "l1", from: "caller", to: "s3", gate: "IAM check" }]
  };
  if (mode === "check") {
    base.steps = [{ link: "l1", dir: 1, kind: "req", stop: "gate", gate: "check", hold: true, text }];
  } else if (mode === "allow") {
    base.steps = [
      { link: "l1", dir: 1, kind: "req", gate: "pass", text: "No Deny, and an Allow matches, so the request goes through." },
      { link: "l1", dir: -1, kind: "reply", text: "S3 returns q1.json." }
    ];
  } else {
    base.steps = [
      { link: "l1", dir: 1, kind: "req", stop: "gate", gate: "deny", text: "An Explicit Deny matched, or no Allow matched at all." },
      { link: "l1", dir: -1, kind: "deny", start: "gate", text: "Access denied. The request never reaches the bucket." }
    ];
  }
  return base;
}
})();
