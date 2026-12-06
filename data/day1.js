// Day 1 course data — loaded before main script
// Exposes window.DAYS so the app can support multiple days.
window.DAYS = window.DAYS || {};
window.DAYS[1] = {
      day: 1,
      lessons: [
        {
          id: "d1-l1",
          title: "Who can log in",
          story: "Every AWS account starts with one owner login, and then you add safer ways for people and apps to sign in. Learning who logs in and how policies read requests keeps your account safe.",
          analogy: "Think of an office building with a master deed, named badges, temporary visitor passes, and security rules that check every door.",
          type: "linear",
          nodes: [
            {
              id: "who-1",
              step: 1,
              title: "Root user and MFA",
              plainAction: "Lock root away and enable MFA for a second sign-in code.",
              connectorLabel: "Next: human logins",
              connectorType: "warn",
              simple: "The root user is the first login created with an AWS account and has full access. MFA (Multi-Factor Authentication) adds a second code so a password alone is not enough.",
              analogy: "A building deed stays locked in a safe, and opening the safe takes a key plus a one-time code.",
              example: "In account 123456789012, the owner turns on MFA for the root user and skips root for daily work.",
              examTip: "Enable MFA on the root user first when securing a new AWS account.",
              trap: "Do not use the root user for everyday tasks or assume IAM policies can block root.",
              deeper: "The root user controls account-level owner actions like closing the account or changing core billing ownership. IAM policies apply to IAM identities, not the root user. MFA options and console sign-in steps can evolve, so verify in AWS docs."
            },
            {
              id: "who-2",
              step: 2,
              title: "IAM users",
              plainAction: "Give each teammate their own named IAM user login.",
              connectorLabel: "Next: grouping users",
              connectorType: "neutral",
              simple: "IAM (Identity and Access Management) is the AWS service for logins and permissions. An IAM user is one login tied to one human.",
              analogy: "Each worker gets their own named badge instead of sharing one master badge.",
              example: "In account 123456789012, engineer Sam signs in with IAM user sam-dev and their own password.",
              examTip: "Create one IAM identity per human so activity logs show who acted.",
              trap: "Avoid sharing one IAM user login across multiple people.",
              deeper: "IAM users have a long-term password or access keys inside a single AWS account. For large companies with many accounts, AWS recommends workforce federation instead of creating many IAM users. Supported identity limits and defaults exist, so verify in AWS docs."
            },
            {
              id: "who-3",
              step: 3,
              title: "IAM groups",
              plainAction: "Group IAM users together so they share one permission list.",
              connectorLabel: "Next: temporary access",
              connectorType: "ok",
              simple: "An IAM group holds IAM users so you can grant permissions to a whole team at once. Groups cannot hold other groups.",
              analogy: "Putting all analysts on one roster so they all get the same floor access together.",
              example: "In account 123456789012, IAM group analysts holds three users and gets read-only access.",
              examTip: "Attach permission policies to IAM groups rather than editing each user separately.",
              trap: "Do not expect IAM groups to nest inside other IAM groups or attach to EC2 instances.",
              deeper: "IAM groups only contain IAM users and do not have their own sign-in credentials. Grouping users reduces mistakes when onboarding or offboarding team members. Group quotas apply per account, so verify in AWS docs."
            },
            {
              id: "who-4",
              step: 4,
              title: "IAM roles",
              plainAction: "Use IAM roles for temporary access by apps and trusted services.",
              connectorLabel: "Next: reading a policy",
              connectorType: "ok",
              simple: "An IAM role issues temporary security tokens instead of permanent passwords. An AWS service like EC2 (virtual server) can assume a role safely.",
              analogy: "A temporary contractor badge handed out for a job and returned when finished.",
              example: "In account 123456789012, EC2 assumes role app-s3-writer to upload files without saving keys on disk.",
              examTip: "Pick an IAM role whenever an AWS service like EC2 or Lambda needs permissions.",
              trap: "Do not create long-lived IAM user keys for an EC2 app when an IAM role fits.",
              deeper: "When an identity assumes a role, AWS STS (Security Token Service) returns temporary credentials that expire automatically. Roles also support cross-account access from account 111122223333 to account 123456789012. Token duration options vary by call, so verify in AWS docs."
            },
            {
              id: "who-5",
              step: 5,
              title: "How to read a policy",
              plainAction: "Read Effect, Action, Resource, and Condition together in every policy.",
              connectorLabel: "Next: API keys",
              connectorType: "neutral",
              simple: "Effect says Allow or Deny, Action names the API call, and Resource names the target item. Condition adds extra checks like IP address or time.",
              analogy: "A rule that says you may enter room B only if your badge is active and you are on-site.",
              example: "{\"Effect\":\"Allow\",\"Action\":\"s3:GetObject\",\"Resource\":\"arn:aws:s3:::docs-123456789012/*\",\"Condition\":{\"IpAddress\":{\"aws:SourceIp\":\"203.0.113.0/24\"}}}",
              examTip: "Check Effect, Action, Resource, and Condition keys whenever a policy allows or blocks access.",
              trap: "Do not ignore Condition blocks; a mismatch means the statement does not match.",
              deeper: "A policy statement without a matching Condition is evaluated without extra context checks, while a Condition requires context keys to match. Remember that an Explicit Deny overrides an Explicit Allow. Policy syntax and condition keys are documented in AWS docs."
            },
            {
              id: "who-6",
              step: 6,
              title: "Access keys",
              plainAction: "Protect CLI and SDK access keys like passwords and rotate them.",
              connectorLabel: "Next: workforce login",
              connectorType: "risk",
              simple: "The AWS CLI (command-line tool) and SDKs (code libraries) use access keys to sign API requests. Leaked keys let attackers call AWS from anywhere.",
              analogy: "A secret API passkey printed in a config file; if dropped, anyone can use it.",
              example: "In account 123456789012, a developer runs aws s3 ls using a local CLI profile with access keys.",
              examTip: "Prefer temporary credentials or IAM roles over static access keys whenever possible.",
              trap: "Never commit access keys into source code repositories or share them in chat.",
              deeper: "IAM users can have up to two active access keys at a time to support zero-downtime key rotation. You should audit key usage regularly and disable or delete keys that are no longer needed. Key quotas and rotation workflows are covered in AWS docs."
            },
            {
              id: "who-7",
              step: 7,
              title: "IAM Identity Center",
              plainAction: "Manage workforce sign-in and permission sets across AWS accounts centrally.",
              connectorLabel: "Next: external sign-in",
              connectorType: "ok",
              simple: "IAM Identity Center (formerly AWS Single Sign-On) gives employees one sign-in portal and maps permission sets to AWS accounts. It simplifies access across many accounts.",
              analogy: "One central badge office that assigns building access across several branches.",
              example: "An admin assigns a ReadOnly permission set in account 123456789012 and account 111122223333 via IAM Identity Center.",
              examTip: "Choose IAM Identity Center for multi-account workforce access and central permission management.",
              trap: "Do not confuse IAM Identity Center workforce access with creating separate IAM users in every account.",
              deeper: "IAM Identity Center provisions short-lived access into member accounts using permission sets backed by IAM roles. It integrates with external identity providers or its built-in directory. Setup details can update, so verify in AWS docs."
            },
            {
              id: "who-8",
              step: 8,
              title: "Federation",
              plainAction: "Let external identity providers grant temporary AWS access without IAM passwords.",
              connectorLabel: "End of lesson",
              connectorType: "ok",
              simple: "Federation connects an external IdP (identity provider) to AWS using standards like SAML or OIDC. Users sign in once with company credentials and get temporary AWS access.",
              analogy: "Showing a trusted company ID at the gate to get a temporary visitor pass inside.",
              example: "Employees sign in via Okta using SAML and assume a role in account 111122223333 for temporary console access.",
              examTip: "Pick federation when users already authenticate through an external identity provider.",
              trap: "Do not create duplicate IAM user passwords when federation with an external IdP is required.",
              deeper: "Federated sessions use temporary credentials rather than long-term IAM user passwords or static keys. SAML 2.0 and OIDC are common protocols for web and app federation. Amazon Cognito handles sign-in for an app's own customers. Provider configuration steps evolve, so verify in AWS docs."
            }
          ],
          presets: [],
          pickXoverY: [
            {
              need: "Let an EC2 instance in account 123456789012 read objects from an S3 bucket safely",
              pick: "IAM Role attached to the EC2 instance",
              why: "It provides temporary credentials automatically and avoids storing static keys on the server."
            },
            {
              need: "Let employees sign in with their existing corporate identity provider across accounts",
              pick: "IAM Identity Center or Federation",
              why: "It centralizes workforce sign-in and uses temporary access instead of separate IAM user passwords."
            }
          ],
          glossary: [
            { term: "root user", plain: "The first account owner login created with an AWS account, with unrestricted access." },
            { term: "MFA", plain: "Multi-Factor Authentication. Requires a second verification code in addition to a password." },
            { term: "IAM", plain: "Identity and Access Management. The AWS service that manages identities and permissions." },
            { term: "IAM user", plain: "A named login inside an AWS account meant for a single human user." },
            { term: "IAM group", plain: "A group of IAM users that shares attached permission policies." },
            { term: "IAM role", plain: "An identity with temporary credentials that trusted users or AWS services can assume." },
            { term: "EC2", plain: "Amazon Elastic Compute Cloud. Virtual servers running in AWS." },
            { term: "Condition", plain: "A policy block that requires extra request details, such as IP address, to match." },
            { term: "access keys", plain: "An access key ID and secret access key used to authenticate CLI or SDK API requests." },
            { term: "IAM Identity Center", plain: "AWS service for managing workforce sign-in and permissions across AWS accounts." },
            { term: "Federation", plain: "Using an external identity provider to grant temporary AWS access without separate IAM passwords." }
          ]
        },
        {
          id: "d1-l2",
          title: "How IAM evaluates requests",
          story: "Every AWS request is checked by IAM before it runs. Even broad Allow rules can be stopped if a matching policy explicitly denies the request.",
          analogy: "Security checks start with no pass (Implicit Deny), look for a matching Allow, and stop immediately if a Deny applies.",
          type: "branching",
          nodes: [
            {
              id: "ev-1",
              step: 1,
              title: "Incoming AWS request",
              plainAction: "A caller in account 111122223333 requests s3:GetObject on a bucket.",
              connectorLabel: "Continue to policy check",
              connectorType: "neutral",
              simple: "IAM gathers relevant policies that apply to the caller and target resource.",
              analogy: "Security checks your pass against applicable rules.",
              example: "In account 111122223333, a caller requests s3:GetObject on arn:aws:s3:::reports-111122223333/q1.json.",
              examTip: "IAM evaluates applicable policies together rather than stopping at one statement.",
              trap: "Do not assume an identity policy always overrides a resource policy.",
              deeper: "IAM collects identity policies, resource policies, permissions boundaries, session policies, and SCPs. Exact evaluation order details are documented in AWS docs.",
              branches: [
                {
                  label: "Continue",
                  toNodeId: "ev-2"
                }
              ]
            },
            {
              id: "ev-2",
              step: 2,
              title: "Any Explicit Deny?",
              plainAction: "Check if a matching policy has Effect: Deny.",
              connectorLabel: "Explicit Deny always wins",
              connectorType: "warn",
              simple: "If any matching policy has Effect: Deny, the request is denied even if Allow exists.",
              analogy: "A stop order overrides a general pass.",
              example: "Policy {\"Effect\":\"Deny\",\"Action\":\"s3:DeleteObject\",\"Resource\":\"*\"} blocks deletes even with broad Allow.",
              examTip: "Explicit Deny always beats Explicit Allow.",
              trap: "Do not assume admin Allow rules bypass an Explicit Deny.",
              deeper: "A single matching Explicit Deny across applicable policies forces a Deny result. Policy guardrail behavior is documented in AWS docs.",
              branches: [
                {
                  label: "Yes (Explicit Deny found)",
                  toNodeId: "ev-deny"
                },
                {
                  label: "No (No Explicit Deny)",
                  toNodeId: "ev-3"
                }
              ]
            },
            {
              id: "ev-3",
              step: 3,
              title: "Any Explicit Allow?",
              plainAction: "Check if a matching policy has Effect: Allow.",
              connectorLabel: "Default is Implicit Deny",
              connectorType: "neutral",
              simple: "AWS defaults to Implicit Deny; without a matching Allow, the request is denied.",
              analogy: "A locked door stays closed unless a rule grants access.",
              example: "Policy {\"Effect\":\"Allow\",\"Action\":\"s3:GetObject\",\"Resource\":\"arn:aws:s3:::reports-111122223333/*\"} matches.",
              examTip: "New identities start with no permissions until an Allow matches.",
              trap: "Do not confuse Implicit Deny (no Allow) with Explicit Deny (written Deny).",
              deeper: "Action, Resource, and Condition must align for a statement to grant an Explicit Allow. Policy evaluation details are in AWS docs.",
              branches: [
                {
                  label: "Yes (Explicit Allow found)",
                  toNodeId: "ev-allow"
                },
                {
                  label: "No (Implicit Deny)",
                  toNodeId: "ev-deny"
                }
              ]
            },
            {
              id: "ev-allow",
              step: 4,
              title: "Request allowed",
              plainAction: "Allow the request in account 111122223333 and run the action.",
              connectorLabel: "Allowed",
              connectorType: "ok",
              outcome: "ALLOW",
              simple: "IAM permits the request and AWS runs the action.",
              analogy: "Green light at the checkpoint and entry succeeds.",
              example: "In account 111122223333, the caller reads q1.json.",
              examTip: "Same-account calls can be allowed via identity or resource policy.",
              trap: "Cross-account access typically needs permission on both sides.",
              deeper: "Allowed API calls are recorded in CloudTrail when logging is enabled. Logging behavior is covered in AWS docs."
            },
            {
              id: "ev-deny",
              step: 4,
              title: "Request denied",
              plainAction: "Block the request in account 111122223333 with AccessDenied.",
              connectorLabel: "Denied",
              connectorType: "risk",
              outcome: "DENY",
              simple: "Either an Explicit Deny blocked the call or no Allow matched.",
              analogy: "Red light at the checkpoint and entry is blocked.",
              example: "In account 111122223333, a blocked call returns AccessDenied.",
              examTip: "Check for Explicit Denies and missing Allow statements when debugging AccessDenied.",
              trap: "Adding another Allow policy will not cancel an Explicit Deny.",
              deeper: "Both Explicit Deny and Implicit Deny result in denial during authorization. Error details are documented in AWS docs."
            }
          ],
          presets: [
            {
              id: "preset-deny",
              label: "Explicit Deny Blocks Request",
              description: "A matching Deny rule applies in account 111122223333.",
              path: ["ev-1", "ev-2", "ev-deny"]
            },
            {
              id: "preset-allow",
              label: "Explicit Allow Permits Request",
              description: "No Deny applies and a matching Allow grants access in account 111122223333.",
              path: ["ev-1", "ev-2", "ev-3", "ev-allow"]
            },
            {
              id: "preset-implicit",
              label: "Implicit Deny Blocks Request",
              description: "No Deny applies and no Allow matches in account 111122223333.",
              path: ["ev-1", "ev-2", "ev-3", "ev-deny"]
            }
          ],
          pickXoverY: [
            {
              need: "Stop a specific action even when broad Allow permissions exist",
              pick: "Explicit Deny",
              why: "Explicit Deny always overrides Explicit Allow in IAM."
            },
            {
              need: "Explain why an identity with no attached policies cannot access a bucket",
              pick: "Implicit Deny",
              why: "AWS denies actions by default when no Allow statement matches."
            }
          ],
          glossary: [
            { term: "Explicit Deny", plain: "A policy rule with Effect: Deny that blocks access and overrides Allow." },
            { term: "Implicit Deny", plain: "Default denial when no matching Allow rule permits the action." },
            { term: "Explicit Allow", plain: "A policy rule with Effect: Allow that permits an action when no Deny applies." }
          ]
        }
      ],
      compare: [
        {
          need: "Give an EC2 workload temporary credentials without storing static keys on the server",
          pick: "IAM Role",
          why: "Provides temporary credentials automatically and avoids storing long-term secrets on disk.",
          wrongOptions: [
            {
              name: "IAM User Access Keys",
              whyWrong: "Long-term keys create leak risk if exposed in files or code."
            },
            {
              name: "Root User Login",
              whyWrong: "Root is the owner account login and should not be used for workloads."
            }
          ]
        },
        {
          need: "Manage sign-in and permissions for workforce users across multiple AWS accounts",
          pick: "IAM Identity Center",
          why: "Centralizes workforce access and permission sets across accounts.",
          wrongOptions: [
            {
              name: "Separate IAM Users per Account",
              whyWrong: "Managing many separate IAM user logins across accounts adds overhead and sprawl."
            },
            {
              name: "Shared Root Password",
              whyWrong: "Sharing root credentials removes individual accountability and risks owner access."
            }
          ]
        }
      ],
      quiz: [
        {
          id: "q-d1-l1-1",
          lessonId: "d1-l1",
          scenario: "A team opens AWS account 123456789012. Before adding users or running daily workloads, what should they do for the root user?",
          options: [
            {
              text: "Turn on MFA for root and stop using root daily",
              correct: true,
              why: "Enabling MFA on root and keeping daily work off root protects account 123456789012 from takeover."
            },
            {
              text: "Create root access keys and save them in a shared script file",
              correct: false,
              why: "Root access keys give unrestricted control and should not be placed in scripts."
            },
            {
              text: "Attach an IAM Deny policy directly to the root user account",
              correct: false,
              why: "IAM policies do not restrict the root user."
            },
            {
              text: "Share one root password across engineers for faster setup",
              correct: false,
              why: "Sharing root credentials removes accountability and exposes full account control."
            }
          ],
          takeaway: "Enable MFA on the root user right away and use IAM identities for daily tasks."
        },
        {
          id: "q-d1-l1-2",
          lessonId: "d1-l1",
          scenario: "In account 123456789012, an EC2 instance needs to upload reports to S3 without storing static keys on the server. Which option fits best?",
          options: [
            {
              text: "Attach an IAM role with S3 write access to EC2",
              correct: true,
              why: "An IAM role delivers temporary credentials to EC2 without storing static keys on disk."
            },
            {
              text: "Save IAM user access keys in an environment file on EC2",
              correct: false,
              why: "Static keys stored on disk can leak and require manual rotation."
            },
            {
              text: "Add the EC2 instance ID into an IAM user group",
              correct: false,
              why: "IAM groups contain IAM users, not EC2 instances."
            },
            {
              text: "Run the upload job using root user credentials",
              correct: false,
              why: "Using root credentials for workloads violates least privilege and exposes the account."
            }
          ],
          takeaway: "Use an IAM role for EC2 workloads so AWS supplies temporary credentials."
        },
        {
          id: "q-d1-l2-1",
          lessonId: "d1-l2",
          scenario: "In account 111122223333, an IAM user has broad s3:* Allow access, while an S3 bucket policy has {\"Effect\":\"Deny\",\"Action\":\"s3:PutObject\",\"Resource\":\"arn:aws:s3:::logs-111122223333/*\"}. What happens on s3:PutObject?",
          options: [
            {
              text: "The upload is blocked because explicit deny wins",
              correct: true,
              why: "A matching explicit deny always overrides any explicit allow during IAM policy evaluation."
            },
            {
              text: "The upload succeeds because s3:* grants broad access",
              correct: false,
              why: "An allow statement never overrides a matching explicit deny statement."
            },
            {
              text: "The upload succeeds if the user switches to another group",
              correct: false,
              why: "Adding another allow policy through a group does not override an explicit deny."
            },
            {
              text: "AWS queues the object until the bucket policy expires",
              correct: false,
              why: "IAM denies the request immediately rather than queuing a blocked write."
            }
          ],
          takeaway: "Explicit deny always wins over explicit allow when both match a request."
        },
        {
          id: "q-d1-l2-2",
          lessonId: "d1-l2",
          scenario: "In account 111122223333, an admin creates a new IAM user and attaches no policies or groups. The user tries to list S3 buckets. Why is the call blocked?",
          options: [
            {
              text: "Implicit deny blocks requests with no matching allow",
              correct: true,
              why: "AWS denies requests by default when no policy explicitly allows the action."
            },
            {
              text: "An explicit deny statement is added to every new user",
              correct: false,
              why: "New users start with no allow rules rather than a written explicit deny statement."
            },
            {
              text: "New users must wait for daily policy sync before calling S3",
              correct: false,
              why: "IAM policy changes take effect without waiting for a daily sync window."
            },
            {
              text: "S3 blocks all IAM users unless a bucket policy denies root",
              correct: false,
              why: "S3 does not require a root deny rule to block unpermitted IAM users."
            }
          ],
          takeaway: "New IAM identities start with implicit deny until a matching allow grants access."
        },
        {
          id: "q-d1-l2-3",
          lessonId: "d1-l2",
          scenario: "In account 111122223333, IAM user pat has no identity policy attached, but an S3 bucket policy allows pat to read objects. What happens when pat calls s3:GetObject?",
          options: [
            {
              text: "The request is allowed via the same-account resource policy",
              correct: true,
              why: "Within the same account, an explicit allow on a resource policy can permit the request when no deny matches."
            },
            {
              text: "The request is denied because identity policies are mandatory",
              correct: false,
              why: "In the same account, a matching explicit allow on a resource policy is sufficient without an identity policy."
            },
            {
              text: "The request is denied unless pat also belongs to an admin group",
              correct: false,
              why: "Admin group membership is not needed when the bucket policy allows pat in the same account."
            },
            {
              text: "The request fails until pat creates a new access key pair",
              correct: false,
              why: "Creating a new access key pair does not change IAM policy evaluation."
            }
          ],
          takeaway: "Within the same account, a resource policy allow can permit access without an identity policy."
        }
      ]
};
