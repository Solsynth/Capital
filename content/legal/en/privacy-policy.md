---
lang: en
title: Privacy Policy
description: This Privacy Policy explains how Solsynth products collect, use, protect, and process your personal information, applicable to all Solsynth services including Solar Network, Thinking, Persona, and our websites.
updatedDate: "2026-12-20"
---

Solsynth (hereinafter referred to as “we,” “us,” or “Solsynth”) is committed to protecting your privacy. This Privacy Policy (hereinafter referred to as the “Policy”) explains how we collect, use, store, share, and protect your personal information when providing Solsynth products and services (hereinafter referred to as “Services”). This Policy applies to all Solsynth Services, including but not limited to Solar Network (such as Solarpass, Sphere, Messager, Drive/DysonFS, Wallet, and Develop), the Thinking and Persona AI services, and our websites such as solian.app and solsynth.dev. Product-specific notices (for example, the [Persona User Agreement & Privacy Policy](/en/legal/persona-user-agreement)) supplement this Policy; if they conflict regarding a specific product, the product-specific notice controls for that product.

By using our Services, you confirm that you have read, understood, and agree to this Policy. If you do not agree with this Policy, please immediately cease using our Services.

## 1. Information Collection

We collect only the information necessary to provide, operate, secure, and improve our Services. Depending on the Service and how you use it, we may collect the following types of personal and non-personal information:

### 1.1 Account, Identity, and Authorization Information

- **Account details**: Username, nickname, account ID, language, region, account status, timestamps, badges, level, social credits, and profile picture or profile customization data.
- **Profile information** (provided at your discretion): first, middle, and last name, bio, gender, pronouns, timezone, location, birthday, links, profile and background images, and account board items.
- **Contact information**: email address, phone number, and/or address, including verification status and whether a contact is public or primary. Some contact information is required for account verification and security.
- **Authentication and security data**: hashed passwords or PINs, two-factor/TOTP secrets, passkeys/WebAuthn credentials, email or in-app verification codes, recovery codes, active sessions, device and login records, and related security events. Passwords are stored using one-way hashing (BCrypt).
- **Connected accounts and OAuth**: third-party sign-in or connection identifiers (such as Google, Apple, Microsoft, or other supported providers), OAuth access and refresh tokens, granted scopes, profile data made available by the provider, and connection metadata.
- **Public keys and credentials**: SSH and PGP public keys and fingerprints, API access tokens (stored hashed or encrypted where applicable), developer project, app, bot, and Mini App configuration data, and OAuth application credentials.

### 1.2 Content and Activity Data

- **Posts and publications**: posts, replies, quotes, reposts, polls/attachments where available, titles, descriptions, drafts, scheduled posts, edits, visibility settings (such as Public, Unlisted, Friends, Close Friends Only, Private, or Quiet Public), Realm association, tags, categories, mentions, reactions, bookmarks, awards, view and interaction counts, and moderation or report records.
- **Federation data**: ActivityPub actor identifiers, post URIs, delivery records, signatures and server keys, and interactions with remote fediverse accounts and servers when content is federated.
- **Messaging and communication**: chat rooms, direct messages, group messages, message metadata, attachments, voice messages, read receipts, reactions, pins, encryption metadata, and call/livestream session metadata. Some chats support end-to-end encryption (MLS); where enabled, message content is stored in encrypted form and we cannot read its plaintext.
- **Files and Drive**: uploaded files, attachments, file metadata, storage pool selection, and related access records. Certain files may support end-to-end encryption.
- **Realms and communities**: Realm memberships, roles, permissions, labels, descriptions, moderation logs, boost participation, and related activity.
- **Social and personal features**: account statuses and presence (including online/idle state, connected devices, custom status, and presence activities; optional presence providers such as Steam or Last.fm if you connect them), calendar events and subscriptions, check-ins and ritual data, fortune reports, accomplishments, and relationships (friends, followers, blocks).
- **Notifications and support**: notification content, delivery and read status, push device tokens and push provider information, support tickets, attachments, abuse reports, appeals, and related communications.
- **Wallet and purchases**: wallet balances, pockets, transactions, orders, subscriptions, gifts, coupons, merchants, settlements, purchase history, and subscription status.

### 1.3 AI Features and Derived Data

When you use Thinking, Persona, check-in fortune generation, translation, post classification, post safety signals, or other AI-assisted features, we process and may store:

- prompts, messages, files, images, attachments, generated outputs, chat history, and conversation context;
- summaries and compacted context, extracted memories and preferences (such as your name, location, workplace, interests, or relationship state), cross-conversation recall, mood/relationship state, agent identity notes, and tool calls or results used by AI agents;
- model, token usage, request metadata, safety and moderation signals, and linked billing records;
- post text and metadata sent to AI processing for category classification, spam/toxicity/clickbait/quality scoring, or translation; and
- check-in data, fortune prompts, public events, notable days, and recent fortune history used to generate check-in fortune content.

AI prompts, context, attachments, memories, and tool results may be shared with upstream AI providers as described in Section 3.1.

### 1.4 Automatically Collected Technical Information

- **Network and device information**: IP address, device identifiers, operating system and version, browser or app type and version, language, timezone, network and connection information, and request headers (including User-Agent and client capabilities).
- **Approximate location**: we may derive city-level or regional location from your IP address using a GeoIP database (such as MaxMind GeoLite2) for security, diagnostics, and features such as IP check; this location may be stored in account or action logs where those features are used.
- **Usage and logs**: access times, pages or features used, API calls, request and error logs, action logs, moderation and audit logs, risk-control events, rate-limit and captcha verification results, and security signals.
- **Cookies and local storage**: authentication/session cookies, language preference cookies (such as `i18n_redirected`), local storage for preferences such as theme settings, and a first-party visitor cookie (such as `sol_visitor`) used for analytics.
- **First-party analytics**: we may record usage events through our own analytics system, using a visitor identifier and a peppered hash of your IP address rather than your raw IP in stored analytics events. Analytics event retention is configured by deployment (currently around 180 days by default, subject to change).
- **Website analytics and diagnostics**: our websites load third-party analytics scripts (Umami Cloud and Google Analytics) and may use error-monitoring services (such as Sentry where enabled) to collect page views, interactions, device/browser data, approximate location, and diagnostic information.

### 1.5 Payment Information

Payments and subscriptions may be processed by third-party payment platforms (such as the Apple App Store, Paddle, or Afdian) or through Solar Network Wallet. We receive transaction, order, subscription, invoice, and payer status identifiers, amounts, currencies, and product information. We do not store full payment card numbers; payment details are handled by the applicable payment provider under its own terms and privacy policy.

We do not intentionally collect personal information beyond what is necessary for the Services and strive to minimize data collection to protect your privacy.

## 2. Information Use

We use the collected information to:

- **Provide Services**: support account registration, authentication, profile management, posting, messaging, file storage, federation, calls, livestreams, notifications, wallet and subscription functions, developer tools, and customer support.
- **Operate AI Features**: generate AI outputs, maintain chat history and continuity, extract and apply memories and personalization, execute agent tools, generate check-in fortunes, classify posts, compute safety/quality signals, and provide translation. To do this, content and related context may be sent to upstream AI providers.
- **Personalization and Recommendations**: customize the service experience based on user preferences and activity, such as language, visibility settings, timeline ranking, interest profiles based on tags/categories/publishers/collections, subscription signals, and automated-account deranking.
- **Safety, Moderation, and Security**: detect and prevent fraud, spam, abuse, harassment, malware, exploitation of vulnerabilities, automated manipulation, and other violations of the [User Agreement](/en/legal/user-agreement) or applicable policies; operate captcha, rate limits, automoderation, content moderation, risk controls, and account enforcement.
- **Improve Services**: analyze usage, feedback, diagnostics, and performance to optimize service functionality, reliability, and user experience, using aggregated or de-identified data where feasible.
- **Communicate**: send service-related notifications, verification emails, security alerts, support responses, and updates to terms or policies.
- **Payments and Accounting**: process purchases, subscriptions, renewals, refunds, settlements, and maintain billing and audit records.
- **Legal Compliance**: comply with applicable laws, regulations, legal processes, or lawful government requests, and enforce or defend our rights.

Where applicable law requires a legal basis, we rely on performance of a contract, our legitimate interests in operating and securing the Services, your consent, and compliance with legal obligations.

## 3. Data Sharing

We value your privacy and do not sell your personal information or share it for third-party behavioral advertising. We may share information in the following circumstances:

### 3.1 With Service Providers and Processors

We share limited information with trusted service providers that process data on our behalf or as independent providers for the purposes described below. These providers are bound by confidentiality and data-protection obligations and may only use the data to provide their services to us or as described in their own policies:

- **Cloud hosting and infrastructure**: cloud hosting, PostgreSQL databases, Redis caches, NATS messaging, backups, and related infrastructure. Our deployments currently include Tencent Cloud servers located in Hong Kong and other cloud infrastructure providers.
- **Object storage**: user-uploaded files, attachments, voice messages, images, and artifacts may be stored on S3-compatible object storage services such as Cloudflare R2, RainCloud, MinIO, or other configured storage pools, possibly in different regions depending on the selected pool.
- **AI and model providers**: Thinking, Persona, and certain AI-assisted features send prompts, messages, attachments, context, memories, tool results, post text, and technical metadata to upstream model providers such as OpenRouter, DeepSeek, OpenAI, Anthropic (Claude), Google Gemini, Groq, Mistral, xAI, Moonshot, Together AI, Fireworks AI, and other configured providers or custom/BYOK endpoints. Upstream providers may log or retain requests under their own policies. See the [Persona User Agreement & Privacy Policy](/en/legal/persona-user-agreement) for Persona-specific details.
- **Translation providers**: when you use translation features, post content and related parameters are sent to our translation provider, currently Tencent Cloud Translation, to produce the translation.
- **Real-time communication**: real-time calls and livestreams use LiveKit Cloud, which processes connection, room, media, and participant data necessary to provide the service.
- **Push notification providers**: notifications may be delivered through Firebase Cloud Messaging (Google), Apple Push Notification service (APNs), UnifiedPush, or our own push relay, which receive device tokens and notification contents.
- **Email delivery**: verification, security, and notification emails are sent through our email delivery infrastructure and SMTP/email service providers, which receive recipient names, email addresses, and email content.
- **Captcha and security**: we use Cloudflare Turnstile (or similar security providers) to verify requests and prevent abuse; related browser and request data is shared with the provider.
- **Analytics and diagnostics**: our websites use Umami Cloud and Google Analytics to understand usage; we may use error-monitoring services such as Sentry where enabled. These providers may receive device/browser data, IP addresses, page views, and diagnostic information under their own privacy policies.
- **Payments**: Apple App Store, Paddle, Afdian, and our wallet/payment infrastructure process payment, order, subscription, and settlement data as needed to complete transactions and handle refunds.
- **Sign-in and connected services**: if you sign in with or connect third-party services (such as Google, Apple, Microsoft, Steam, or Last.fm), those providers share authentication and profile data with us, and we send them the information necessary for the connection.
- **Edge relay and media proxy**: we may use Cloudflare Workers or similar edge relays to fetch link previews (OpenGraph data), deliver ActivityPub activities, and proxy or cache media, which involves sharing target URLs, delivery activities, and request data with the relay provider.

### 3.2 Public Content, Federation, and Other Users

- Content you post publicly, your public profile, Realm information, and public interactions are visible to others and may appear in timelines, search, recommendations, feeds, and third-party clients.
- If you use federation (ActivityPub), public posts, profiles, follows, and interactions may be delivered to remote servers and stored or copied by third parties. We cannot delete or recall copies held by remote servers.
- Visibility settings, Realm association, and privacy controls affect distribution, but content shared with other users or the public may be copied or re-shared by them.
- Certain features allow other users or third-party apps to see your presence, read receipts, mutual friends, or shared content according to your settings.

### 3.3 Developers, Third-Party Apps, and Integrations

When you authorize third-party applications, bots, Mini Apps, or OAuth clients, they may receive your information according to the scopes you grant. Their handling of your data is governed by their own terms and privacy policies, not this Policy. You should review the permissions and scopes before authorizing them.

### 3.4 Legal Requirements and Safety

- We may disclose your information if required by law, court orders, legal processes, or lawful requests from government authorities, including in response to assistance and investigation requests.
- To protect the legitimate interests of Solsynth, users, or others (for example, to prevent fraud, abuse, security incidents, or illegal activity, or to enforce our agreements), we may share necessary information with service providers, authorities, or affected parties.
- We may disclose account records, IP addresses, device identifiers, content, and other information we possess when legally required or permitted, as described in the [User Agreement](/en/legal/user-agreement).

### 3.5 Business Transfers and Aggregated Data

- We may share or transfer information in connection with a merger, acquisition, financing, reorganization, or sale of all or part of our assets, subject to appropriate confidentiality protections.
- We may share aggregated or de-identified data (such as service usage statistics) that does not reasonably identify you.

## 4. Data Storage, Retention, and Cross-Border Transfer

- **Storage Location**: Text and account data are stored in our databases and cloud infrastructure; our current deployments include servers located in Hong Kong and other regions. User-uploaded files are stored on S3-compatible object storage services (such as Cloudflare R2, RainCloud, or other configured storage pools) depending on the selected pool.
- **Cross-Border Transfer**: As our service providers may be located in different countries or regions, your information may be transferred outside your country or region. Where required, we take reasonable measures to ensure transfers comply with applicable data protection laws (such as GDPR or CCPA).
- **Storage Duration**: We retain your personal information only for as long as necessary for the purposes described in this Policy (such as during account activity, to provide features, or as required by law). Retention varies by data type:
  - verification, password-reset, and account-deletion confirmation links typically expire after about 24 hours;
  - presence artwork and voice messages are currently retained for about 30 days before cleanup, unless configured otherwise;
  - analytics events are retained according to deployment configuration (currently around 180 days by default);
  - sessions and tokens are retained until expiry or revocation;
  - account, content, moderation, security, billing, and audit records may be retained for longer periods as required for legal, security, accounting, or dispute-resolution purposes.
- **Deletion and backups**: upon account deletion or user request, data is removed from active systems as described in Section 7. Some deleted records may remain as soft-deleted or tombstoned rows hidden from normal use, and backups, logs, moderation records, or billing records may be retained for a period as required by law or our legitimate interests.

## 5. Data Security

We implement reasonable technical and organizational security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. These measures include, as applicable:

- **Encryption**: Data transmission is encrypted using TLS/SSL. Sensitive credentials such as OAuth tokens and AI provider API keys are encrypted where featured; passwords and authentication secrets are stored hashed or protected with appropriate cryptographic controls.
- **End-to-end encryption**: Certain chats (MLS) and Drive files may support end-to-end encryption; where enabled, content is stored encrypted and we cannot read its plaintext.
- **Access controls and key management**: Role-based access controls, secret management, and credential rotation practices limit access to authorized personnel and systems.
- **Monitoring and logging**: We maintain action logs, security monitoring, and risk controls to detect abuse and potential threats.
- **Account protections**: We support passkeys, two-factor authentication, session management, and email/security verification.

However, no online transmission or storage is completely secure. In the event of a data breach, we will notify affected users and relevant authorities promptly in accordance with applicable laws.

## 6. Your Rights

Subject to applicable laws, you have the following rights, regardless of account status:

- **Right to Access**: View the personal information we hold about you.
- **Right to Rectification**: Request correction of inaccurate or incomplete personal information.
- **Right to Erasure**: Request deletion of your personal information and account (subject to legal restrictions and retention obligations).
- **Right to Restrict Processing**: Request restriction of data processing in specific circumstances.
- **Right to Data Portability**: Request your personal information in a structured, commonly used format.
- **Right to Object**: Object to processing based on legitimate interests or for specific purposes where applicable.
- **Right to Withdraw Consent**: Withdraw consent where processing is based on consent, without affecting prior lawful processing.
- **Right to Non-Discrimination**: Not be discriminated against for exercising privacy rights.

### Exercising Your Rights

- Many controls are available directly in the Services, such as visibility and profile privacy settings, deleting posts or messages, managing sessions and connected apps, disconnecting OAuth connections or presence providers, adjusting notification preferences, deleting AI memories or conversations, blocking users, and requesting account deletion.
- You may also submit requests via [lily@solsynth.dev](mailto:lily@solsynth.dev). We may require identity verification to ensure security.
- We will respond to requests within the time frame specified by applicable laws (typically 30 days).

## 7. Data Deletion and Export

### 7.1 Data Deletion

- **User Request**: You may request deletion of your personal information or account at any time through account settings or by contacting us. We may require confirmation via a verification link or code before processing account deletion.
- **Effect of account deletion**: Deleting your account revokes access to Services such as Solarpass and removes or de-identifies account and profile data from active systems, including account statuses, presence, relationships, memberships, and connected account records as described in product-specific documentation. Public content that has been federated to third-party servers, copies retained by other users, or records we must keep for legal, security, billing, or audit reasons may not be immediately deleted or may remain in backups for a period.
- **Proactive Deletion**: We may delete certain data for maintenance purposes (e.g., reclaiming resources), such as inactive accounts, expired links, or temporary files. We **should** notify users and provide a backup opportunity before proactive deletion where required by law and feasible.
- After deletion, you may no longer access related Services and account recovery may not be possible.

### 7.2 Data Export

- You may request to export your personal information via [lily@solsynth.dev](mailto:lily@solsynth.dev) or available account data-export tools.
- **Process**:
  1. After submitting a request, we will verify your identity using the provided email address and account information.
  2. Upon verification, we will provide a structured copy of your data (e.g., JSON or CSV format) to the extent technically feasible and required by law.
  3. Exporting data does not automatically delete your account unless you separately request account deletion or the export process states otherwise.
- **Note**: We may not send additional confirmation emails beyond verification. Account deletion is irreversible once completed.

## 8. Third-Party Links and Services

Our Services may contain links to third-party services or integrate third-party functionality (e.g., sign-in providers, analytics providers like Umami Cloud and Google Analytics, payment processors, AI model providers, LiveKit, Cloudflare, or content hosted on remote federated servers). These third parties have their own privacy policies, and we are not responsible for their practices. Please review their policies before providing data to them.

## 9. Children’s Privacy

Our Services are not intended for children under 13 years of age (or the minimum age specified by applicable law). If we discover that a minor has used our Services without parental or guardian consent, we will terminate their account and delete related data as required by law.

## 10. Updates to This Policy

We may update this Policy from time to time to reflect changes in legal, technical, or business requirements. We will notify users of material updates via email, in-app notifications, or official website announcements and update the effective date at the top of this Policy. Continued use of the Services after updates take effect constitutes agreement to the updated Policy.

## 11. Contact Us

For questions, complaints, or requests to exercise your rights, please contact:

- Email: [lily@solsynth.dev](mailto:lily@solsynth.dev)

We will respond as soon as reasonably possible, typically within 30 days.

Thank you for trusting Solsynth. We are committed to protecting your privacy and providing a secure service experience.
