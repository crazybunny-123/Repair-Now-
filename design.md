# RepairConnect Mobile App - Design Plan

## Overview
RepairConnect is a two-sided marketplace mobile app connecting users who need repairs with qualified technicians. The app features two distinct interfaces: a **User App** for posting repair requests and tracking progress, and a **Technician App** for managing jobs and updating statuses. Both apps share a common backend and payment system.

---

## Screen List

### User App Screens
1. **Onboarding** - Welcome, sign-up/login flow
2. **Login/Register** - Email/password authentication
3. **Home** - Dashboard with quick actions and recent requests
4. **Post Repair Request** - Multi-step form to describe the repair issue
5. **Request Details** - View full details of a posted request
6. **Active Jobs** - List of ongoing repair requests
7. **Job Tracking** - Real-time status updates and technician location
8. **Completed Jobs** - History of finished repairs
9. **Payment** - Payment method selection and processing
10. **Profile** - User profile, settings, payment methods
11. **Notifications** - Push notification center

### Technician App Screens
1. **Onboarding** - Welcome and ID/face verification setup
2. **ID Verification** - Upload government ID and take selfie
3. **Face Verification** - Biometric authentication setup
4. **Login** - Biometric or password login
5. **Home** - Dashboard with available jobs
6. **Available Jobs** - Browse and filter repair requests nearby
7. **Job Details** - Full details of a selected repair request
8. **My Jobs** - Accepted jobs and current assignments
9. **Job Progress** - Update repair status and upload photos
10. **Earnings** - View completed jobs and earnings
11. **Profile** - Technician profile, verification status, ratings
12. **Notifications** - Job alerts and messages

---

## Primary Content and Functionality

### User App

#### Onboarding Screen
- Welcome message and app benefits
- Sign up / Login buttons
- Skip option for demo mode

#### Login/Register
- Email input field
- Password input field
- "Forgot Password" link
- Sign up option
- Social login (optional)

#### Home Screen
- Greeting with user name
- Quick action buttons: "Post Repair Request", "Track Job"
- Recent requests summary (1-2 cards)
- Upcoming appointments
- Navigation to full history

#### Post Repair Request (Multi-step)
- **Step 1:** Category selection (appliances, electronics, furniture, etc.)
- **Step 2:** Issue description (text input + optional photo upload)
- **Step 3:** Location (map picker or address input)
- **Step 4:** Preferred date/time
- **Step 5:** Budget range
- **Step 6:** Review and confirm

#### Request Details
- Issue description and photos
- Location and date/time
- Assigned technician info (name, rating, photo)
- Current status (Pending, Accepted, In Progress, Completed)
- Estimated cost
- Action buttons: Cancel, Message Technician, Rate

#### Active Jobs
- List of ongoing repairs with status badges
- Technician name and photo
- Estimated completion time
- Tap to view details or track

#### Job Tracking
- Real-time status updates
- Technician location on map
- Estimated arrival time
- Chat with technician
- Photo updates from technician

#### Payment
- Payment method selection (card, wallet, cash)
- Amount to pay
- Tip option
- Confirm payment button

#### Profile
- User photo and name
- Email and phone
- Saved payment methods
- Address book
- Settings (notifications, language, etc.)
- Logout button

---

### Technician App

#### ID Verification
- Upload government ID (front and back)
- Verify ID details match profile
- Confirmation status

#### Face Verification
- Biometric setup instructions
- Take selfie for verification
- Match face with ID photo
- Confirmation status

#### Home Screen
- Greeting with technician name
- Available jobs count
- Quick stats: Today's earnings, Rating
- "View Available Jobs" button
- Current job status (if any)

#### Available Jobs
- List of nearby repair requests
- Distance from current location
- Category and brief description
- Budget/estimated pay
- Customer rating
- Accept/Skip buttons
- Filter options (category, distance, budget)

#### Job Details
- Full issue description
- Customer photo and rating
- Location and address
- Preferred date/time
- Budget
- Customer contact info
- Accept/Decline buttons

#### My Jobs
- Tabs: Active, Completed, Cancelled
- Job cards with status
- Tap to view details or update progress

#### Job Progress
- Current status (Accepted, In Progress, Completed)
- Update status buttons
- Photo upload for work progress
- Notes/comments field
- Mark as complete button

#### Earnings
- Total earnings (today, week, month)
- List of completed jobs with amounts
- Payment history
- Withdrawal options

#### Profile
- Technician photo
- Name and rating
- Verification status (ID, Face)
- Skills and specialties
- Response time and completion rate
- Settings and preferences
- Logout button

---

## Key User Flows

### User Flow: Post and Track a Repair Request
1. User opens app → Home screen
2. Taps "Post Repair Request"
3. Selects category (e.g., "Washing Machine")
4. Describes issue and uploads photo
5. Selects location on map
6. Chooses preferred date/time
7. Sets budget range
8. Reviews and confirms request
9. Request posted → Home screen shows "Request Posted"
10. Technicians see the request in their "Available Jobs"
11. Technician accepts → User gets notification
12. User can track technician's location and chat
13. Technician completes work → User reviews and pays
14. User rates technician and provides feedback

### Technician Flow: Accept and Complete a Job
1. Technician opens app → Home screen
2. Taps "View Available Jobs"
3. Browses nearby requests, filters by category
4. Finds a suitable job, taps to view details
5. Reviews customer info, location, budget
6. Taps "Accept Job"
7. Job moves to "My Jobs" → Active tab
8. Navigates to customer location
9. Arrives and updates status to "In Progress"
10. Takes photos of work progress
11. Completes repair and updates status to "Completed"
12. Customer receives notification and payment prompt
13. Technician receives payment and customer rating
14. Job moves to "Completed" tab in earnings history

---

## Color Choices

### Brand Colors
- **Primary (Teal):** `#0a7ea4` - Trust, reliability, professional
- **Secondary (Orange):** `#ff6b35` - Energy, action, call-to-action
- **Success (Green):** `#22c55e` - Completion, approved status
- **Warning (Amber):** `#f59e0b` - Pending, attention needed
- **Error (Red):** `#ef4444` - Issues, cancellations

### Neutral Colors
- **Background:** `#ffffff` (light), `#151718` (dark)
- **Surface:** `#f5f5f5` (light), `#1e2022` (dark)
- **Foreground (Text):** `#11181c` (light), `#ecedee` (dark)
- **Muted (Secondary Text):** `#687076` (light), `#9ba1a6` (dark)
- **Border:** `#e5e7eb` (light), `#334155` (dark)

### Usage
- **Primary (Teal):** Headers, important buttons, active states
- **Secondary (Orange):** CTA buttons, highlights, notifications
- **Success (Green):** Completed jobs, approved status
- **Warning (Amber):** Pending jobs, awaiting action
- **Error (Red):** Cancellations, issues, errors

---

## Design Principles

1. **Mobile-First:** All screens optimized for portrait orientation (9:16 aspect ratio)
2. **One-Handed Usage:** Critical buttons positioned in thumb-reach zone (bottom half of screen)
3. **Apple HIG Compliance:** Follows iOS design standards for consistency and familiarity
4. **Clear Visual Hierarchy:** Important information and actions are prominent
5. **Minimal Cognitive Load:** Simple, focused screens with clear next steps
6. **Real-Time Feedback:** Users always know the status of their requests or jobs
7. **Accessibility:** Large touch targets (min 44x44pt), high contrast text, clear labels

---

## Technical Considerations

- **Two Separate Apps:** User app and Technician app are separate binaries with different branding
- **Shared Backend:** Both apps communicate with the same API server
- **Authentication:** Email/password for users, ID/face verification for technicians
- **Real-Time Updates:** WebSocket or polling for job status and location updates
- **Payments:** Integrated payment gateway (Stripe, PayPal, etc.)
- **Push Notifications:** Server-side delivery for job alerts and status updates
- **Location Services:** GPS for technician location and job proximity
- **Photo Upload:** Camera integration for issue photos and work progress
- **Database:** MySQL with Drizzle ORM for data persistence

---

## Next Steps

1. Create backend API schema and database models
2. Implement user authentication and authorization
3. Build User App screens and flows
4. Build Technician App screens and flows
5. Integrate payment system
6. Add real-time features (WebSocket, push notifications)
7. Test end-to-end workflows
8. Deploy and publish to app stores
