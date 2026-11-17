# CASABLANCA + hotelkit — Hotel Management Application Feature Specification

> **Research date:** 31 October 2026  
> **Purpose:** Consolidated feature inventory and product-development reference for a comprehensive Hotel Management System (HMS).  
> **Scope note:** This document is based on publicly available product pages and documentation. It is a broad functional inventory, not a claim to reproduce every proprietary screen, rule, integration, or contract-specific capability. Availability can vary by product edition, configuration, market, and integration partner. Items marked **Recommended HMS extension** are sensible product-design additions, not assertions that either vendor currently offers them.

---

## 1. Product positioning and boundaries

### 1.1 CASABLANCA hotelsoftware

CASABLANCA is positioned as a hotel software suite centred on a Property Management System (PMS). Publicly documented areas include:

- Property management and front office
- Reservations, room planning, guest records and billing
- Rates, availability, sales and distribution
- CRM and guest communication
- Payment and invoicing workflows
- Digital guest journey, including online check-in/out and guest app
- Housekeeping
- Reporting, controlling, revenue management and analytics
- MICE / seminar / banquet / event management
- Wellness and spa management
- Object and resource management
- Cloud and desktop-connected workflows
- A broad ecosystem of third-party integrations

### 1.2 hotelkit

hotelkit is positioned as a hotel operations platform for team collaboration and operational workflows. Publicly documented areas include:

- Team communication and collaboration
- Shift handovers, news, announcements and chat
- Task management, checklists, calendars and reminders
- Digital handbook, SOP and knowledge management
- Housekeeping planning and room-status workflows
- Maintenance, repair orders and preventive maintenance
- Guest requests and complaints
- Walkthroughs, inspections and security routines
- Asset and facility information
- Analytics, dashboards, reports and exports
- Mobile and browser access
- Multi-property collaboration and central standards

### 1.3 How the products complement one another

| Business capability | PMS-led system (CASABLANCA-style) | Operations platform (hotelkit-style) |
|---|---|---|
| Reservation and room inventory | System of record | Consumes relevant reservation/room context |
| Guest profile and stay | System of record | Uses operationally relevant guest preferences and traces |
| Rates and distribution | System of record / integration hub | Not its core purpose |
| Check-in, checkout and folio | Core workflow | Coordinates supporting tasks |
| Room cleaning | Room/housekeeping status and operational connection | Detailed task assignment, checklists and team coordination |
| Repairs | Room status / integration context | Repair reporting, assignment, progress and maintenance routines |
| Internal communication | May support guest correspondence | Core capability |
| SOPs and team knowledge | Not the primary PMS focus | Core capability |
| Spa, events and resources | Specialist booking and billing modules | Coordinates operational tasks around them |
| Management reporting | Commercial and hotel-performance reporting | Operational productivity and workflow reporting |

**Recommended architecture:** Keep reservations, room inventory, guest accounts and folios in the PMS domain. Keep employee collaboration, SOPs, task execution, repair workflows and operational checklists in the operations domain. Connect them through stable APIs and event-driven integration rather than duplicating the same master data.

---

# PART A — CASABLANCA-STYLE HOTEL PMS

## 2. Property and hotel configuration

### 2.1 Property setup
- Hotel/property profile
- Property name, address, contact details and legal details
- Logo, branding and document templates
- Local language, currency, time zone and date formats
- Local tax and service-charge configuration
- Business hours and operating calendars
- Check-in and checkout times
- Default stay rules
- Property-specific policies
- Room and bed inventory
- Building, floor, wing and room grouping
- Room categories and room types
- Room features and amenities
- Occupancy limits and child/adult capacity
- Accessible-room attributes
- Connecting and adjoining room relationships
- Out-of-order and out-of-service room configuration
- Multiple-property / hotel-group configuration
- Property-level permissions and settings

### 2.2 Room and inventory configuration
- Room master records
- Room number and room name
- Room category assignment
- Room type and occupancy
- Bed configuration
- Room amenities and attributes
- Room status
- Room status history
- Room maintenance notes
- Room blocking and owner-use periods
- Room move and room reassignment
- Room upgrade eligibility
- Room allocation restrictions
- Room category capacity
- Inventory availability by date
- Room type mapping to distribution channels

### 2.3 Hotel operating configuration
- Departments and cost centres
- User-defined reservation sources
- Market segments
- Booking channels
- Guest types and classifications
- Nationality and country lists
- Payment methods
- Invoice and document numbering
- Cancellation and deposit policies
- Packages and inclusions
- Board types and meal plans
- User-defined fields
- Email and document templates
- Operational notes and trace categories

## 3. Reservation management

### 3.1 Reservation creation
- Individual reservation
- Multi-room reservation
- Group reservation
- Company / corporate reservation
- Travel-agent reservation
- Tour-operator reservation
- Walk-in reservation
- Telephone reservation
- Email enquiry conversion
- Website booking import
- OTA/channel booking import
- Reservation from repeat guest profile
- Reservation from existing offer
- Reservation from voucher or gift certificate
- Reservation creation from room plan
- Reservation creation from availability search

### 3.2 Reservation details
- Guest and booker details
- Arrival and departure dates
- Number of nights
- Adults, children and infant counts
- Room type and assigned room
- Rate plan
- Board / meal plan
- Package and included services
- Price and tax breakdown
- Deposit requirements
- Payment method
- Booking source and channel
- Company / travel-agent association
- Special requests
- Guest preferences
- Internal notes
- Guest-facing notes
- Arrival time
- Reservation status
- Cancellation terms
- Booking reference and external channel reference
- User and timestamp audit information

### 3.3 Reservation lifecycle
- Inquiry
- Offer / quotation
- Tentative reservation
- Confirmed reservation
- Waitlisted reservation
- Modified reservation
- Room-type change
- Date change
- Guest-count change
- Reservation split
- Reservation merge
- Room move
- Upgrade / downgrade
- No-show handling
- Cancellation
- Reinstatement, where policy permits
- Early arrival
- Late departure
- Early checkout
- Extension of stay
- Rebooking
- Reservation history and audit trail

### 3.4 Group and allotment reservations
- Group master record
- Group name and contact
- Group arrival/departure dates
- Group room block
- Room-type allocation
- Allotment quantity
- Cut-off date
- Pickup monitoring
- Rooming list
- Guest assignment to rooms
- Group rates
- Group deposits
- Group billing rules
- Individual or master account settlement
- Group notes and instructions
- Group arrival/departure reports
- Release unused inventory
- Group reservation changes

### 3.5 Reservation search and controls
- Search by guest name
- Search by reservation number
- Search by date
- Search by room number
- Search by company
- Search by external booking reference
- Filter by status, source, room type and market segment
- Duplicate reservation detection
- Overbooking warnings and permissions
- Availability conflict warnings
- Reservation change history
- Reservation confirmation and cancellation documents

## 4. Room plan and front-office operations

### 4.1 Visual room plan
- Calendar-based room plan
- Drag-and-drop reservation placement
- Room rows and date columns
- Colour-coded reservation states
- Occupancy overview
- Arrival and departure indicators
- Room availability
- Room assignment
- Unassigned reservations
- Room move
- Reservation extension
- Group booking visibility
- Room blocks
- Out-of-order / out-of-service display
- Filter by floor, building, category or room status
- Daily, weekly and monthly views
- Conflict and overlap warnings
- Search and quick navigation
- Print and export options

### 4.2 Front-desk dashboard
- Arrivals today
- Departures today
- In-house guests
- Expected arrivals
- Expected departures
- Unassigned rooms
- Rooms not ready
- Outstanding balances
- Pending deposits
- VIP arrivals
- Special requests
- Early check-in requests
- Late checkout requests
- No-show candidates
- Group arrivals
- Operational alerts

### 4.3 Check-in
- Reservation lookup
- Walk-in check-in
- Guest identity and contact verification
- Guest data completion
- Room assignment
- Room move during check-in
- Rate and package confirmation
- Deposit collection
- Payment pre-authorisation through an integrated provider
- Registration form
- Digital signature through supported module
- Guest registration / reporting workflow
- Key-card system integration
- Welcome letter and arrival information
- Add-ons and extras
- Check-in status and timestamp

### 4.4 In-house guest management
- In-house guest list
- Guest profile access
- Room and stay details
- Guest preferences
- Guest requests and traces
- Additional occupants
- Room changes
- Posting charges to room
- Guest messages and correspondence
- Wake-up call / service requests through integrations
- Stay extension
- Early checkout
- Account and invoice overview
- VIP and special-occasion indicators

### 4.5 Checkout
- Departure list
- Folio review
- Charge verification
- Split invoice
- Payment settlement
- Deposit deduction / refund
- Invoice generation
- Invoice delivery
- Fiscal / accounting integration where configured
- Key-card status / integration
- Guest registration completion
- Checkout confirmation
- Room status handoff to housekeeping
- Checkout audit record

## 5. Guest profile and CRM

### 5.1 Guest database
- Individual guest profiles
- Company profiles
- Travel-agent profiles
- Tour-operator profiles
- Contact persons
- Name and address
- Email and phone
- Country and language
- Date of birth where lawfully collected
- Nationality where required
- Guest preferences
- Dietary and service preferences
- Stay history
- Reservation history
- Revenue history
- Communication history
- Complaints and service recovery history
- VIP classification
- Guest tags and segments
- Internal notes
- Consent and communication preferences
- Duplicate detection and profile merging

### 5.2 Guest relationship management
- Guest segmentation
- Repeat-guest identification
- Guest recognition
- Guest preferences across stays
- Pre-arrival communication
- In-stay communication
- Post-stay communication
- Birthday / anniversary campaigns
- Guest feedback tracking
- Review / reputation integration
- Loyalty integration
- Campaign and newsletter integration
- Guest satisfaction reporting
- Guest value and spend analysis

### 5.3 Correspondence manager
- Email templates
- Letter templates
- Reservation confirmations
- Offers and quotations
- Pre-arrival emails
- Arrival information
- Payment reminders
- Cancellation confirmations
- Invoices and receipts
- Post-stay messages
- Template variables / merge fields
- Multi-language templates
- Automated sending rules
- Correspondence history
- Delivery status where supported

## 6. Rates, pricing and revenue management

### 6.1 Rate management
- Rate plans
- Seasonal rates
- Date-specific rates
- Room-type rates
- Occupancy-based pricing
- Adult and child supplements
- Single-use supplement
- Extra-bed pricing
- Board supplements
- Package rates
- Corporate rates
- Negotiated rates
- Travel-agent rates
- Group rates
- Non-refundable rates
- Flexible rates
- Advance-purchase rates
- Minimum-stay rules
- Maximum-stay rules
- Closed-to-arrival restrictions
- Closed-to-departure restrictions
- Stop-sell controls
- Rate validity periods
- Rate inheritance / derived rates where supported

### 6.2 Availability and yield controls
- Daily room inventory
- Availability by room category
- Availability by channel
- Allotments and quotas
- Channel restrictions
- Minimum / maximum length of stay
- Overbooking controls
- Pickup monitoring
- Occupancy forecasting
- Rate comparison and analysis
- Revenue-management integration
- Yield recommendations through connected tools
- Rate and availability synchronization

### 6.3 Revenue management and analytics
- Occupancy
- Average Daily Rate (ADR)
- Revenue per Available Room (RevPAR)
- Room revenue
- Revenue by room category
- Revenue by channel
- Revenue by market segment
- Revenue by source
- Booking pace
- Pickup
- Cancellation and no-show trends
- Forecasting
- Budget comparison
- Historical comparison
- Competitor / market benchmark through external providers
- Revenue-management system integration

## 7. Sales, booking engine and distribution

### 7.1 Booking engine
- Website booking widget
- Live availability
- Room and rate display
- Packages and offers
- Guest details capture
- Add-on selection
- Booking confirmation
- Online payment integration
- Voucher redemption where configured
- Multi-language booking flow
- Mobile-responsive booking
- Booking modification / cancellation subject to policy
- Tracking and analytics integration
- Direct-booking source attribution

### 7.2 Channel management
- OTA connectivity
- Booking channel mapping
- Room-type mapping
- Rate-plan mapping
- Availability synchronization
- Rate synchronization
- Restriction synchronization
- Reservation import
- Reservation modification import
- Cancellation import
- Channel error monitoring
- Channel status overview
- Allotment and quota management
- Channel-specific rules
- Central channel control
- Prevention of avoidable overbooking through synchronization

### 7.3 Sales and distribution tools
- Offers and packages
- Direct sales
- Corporate account sales
- Travel-agent sales
- Voucher sales
- Newsletter and campaign links
- Booking conversion reporting
- Channel performance
- Commission and channel cost reporting where supported

## 8. Digital guest journey

### 8.1 Online check-in
- Pre-arrival check-in link
- Guest data confirmation
- Missing information collection
- Registration form completion
- Digital signature
- Arrival-time collection
- Payment or deposit workflow
- Guest identity workflow subject to local legal requirements
- Reception dashboard for online check-in status
- PMS synchronization

### 8.2 Digital kiosk / self-service
- On-site self check-in
- Reservation lookup
- Guest data confirmation
- Digital registration
- Digital signature
- Payment integration
- Room assignment / room readiness checks
- Key-card issuance through supported hardware
- Check-in completion
- Multi-language user interface
- Staff escalation when self-service cannot complete

### 8.3 Guest app / digital guest portal
- Reservation and stay overview
- Online check-in
- Online checkout
- Guest registration
- Digital signature
- Digital invoice
- Online payment
- Hotel information
- Arrival and departure information
- Service information
- Guest requests
- Messaging / communication
- Offers and packages
- Local recommendations and activities
- Digital concierge content
- Push or web notifications where supported
- Multi-language guest interface

### 8.4 Digital documents and billing
- Live invoice overview
- Digital invoice access
- Invoice download
- Invoice delivery
- Payment link
- Online settlement
- Digital receipts
- Guest access to relevant documents

## 9. Payment, invoicing and accounting

### 9.1 Folio and account management
- Guest folio
- Room account
- Company account
- Group master account
- Split folios
- Split billing
- Transfer charges between accounts
- Post room charges
- Post restaurant / POS charges through integration
- Post spa and wellness charges
- Post event and resource charges
- Manual charges
- Discounts
- Corrections and reversals with audit controls
- Deposits and prepayments
- Outstanding balance tracking
- Account statements

### 9.2 Invoicing
- Pro forma invoice where supported
- Final invoice
- Interim invoice
- Split invoice
- Company invoice
- Group invoice
- Credit note / correction workflow
- Invoice templates
- Tax breakdown
- Service-charge breakdown
- Invoice numbering
- PDF / print / email delivery
- Invoice history
- Accounting export

### 9.3 Payment processing
- Cash
- Card terminal integration
- Online payment gateway
- Payment links
- Deposits
- Pre-authorisation through provider integration
- Refunds through provider integration
- Payment reconciliation
- Payment status tracking
- Payment transaction references
- Payment terminal integration
- Payment-provider error handling

### 9.4 Financial controls
- Cashier / shift closing
- Cash reports
- Payment-method reports
- Revenue summaries
- Tax summaries
- Open folios
- Outstanding balances
- Deposit liabilities
- Audit trail
- Accounting export
- Financial system integration

## 10. Housekeeping (PMS-connected capability)

- Room cleaning status
- Vacant / occupied status
- Clean / dirty / inspected status
- Out-of-order / out-of-service status
- Housekeeping dashboard
- Daily room cleaning list
- Departure cleaning list
- Stayover cleaning list
- Priority rooms
- VIP room indicators
- Early-arrival priority
- Late-checkout awareness
- Room-ready notifications
- Housekeeping task assignment
- Cleaning status updates
- Inspection status
- Room notes
- Room history
- Housekeeping mobile app integration
- Lost-and-found integration / workflow
- Minibar consumption workflow
- Maintenance issue handoff
- PMS-to-housekeeping synchronization

> Detailed employee assignment, checklists, room routines and operational execution are expanded in the hotelkit-style section below.

## 11. MICE, seminar, banquet and event management

### 11.1 Event enquiry and sales
- Event enquiry capture
- Customer / company details
- Event type
- Event dates and times
- Expected participants
- Event requirements
- Quotation / offer
- Follow-up status
- Booking confirmation
- Event correspondence
- Event history

### 11.2 Function-space management
- Meeting rooms
- Banquet halls
- Conference rooms
- Room capacities
- Seating layouts
- Setup styles
- Equipment and facilities
- Availability calendar
- Double-booking prevention
- Room setup notes
- Resource allocation

### 11.3 Event planning
- Event agenda
- Session scheduling
- Participant counts
- Room setup
- Food and beverage requirements
- Equipment requirements
- Staff and service requirements
- Event checklists
- Task assignment
- Event documents
- Change history

### 11.4 Event billing
- Room rental
- Catering charges
- Equipment charges
- Additional services
- Package pricing
- Deposits
- Master account
- Charge posting to guest room
- Final event invoice
- PMS integration

## 12. Wellness and spa management

- Spa service catalogue
- Treatment categories
- Treatment duration
- Service pricing
- Therapist / employee profiles
- Therapist availability
- Treatment rooms
- Resource calendars
- Appointment booking
- Appointment changes and cancellations
- Double-booking prevention
- Guest booking
- In-house guest booking
- External customer booking where enabled
- Package and treatment combinations
- Capacity planning
- Staff planning
- Appointment notes
- Service completion status
- Add-on services
- Charge to room
- Direct payment
- Voucher redemption
- Spa revenue reports
- PMS guest and folio integration

## 13. Object and resource management

- Resource master records
- Meeting and seminar rooms
- Sports facilities
- Bike and ski depots
- Equipment and rentable objects
- Resource categories
- Availability calendar
- Reservation of resources
- Capacity and usage rules
- Booking restrictions
- Resource assignment
- Resource status
- Rental periods
- Pricing and fees
- Deposits
- Usage notes
- Resource-related checklists
- Billing and charge posting
- PMS integration

## 14. Gift voucher management

- Voucher creation
- Voucher templates and branding
- Voucher types
- Fixed-value vouchers
- Service / package vouchers
- Voucher code generation
- Voucher sale
- Online voucher sales through supported channels
- Voucher delivery
- Voucher validity
- Voucher balance
- Redemption
- Partial redemption where supported
- Expiry handling
- Voucher status
- Voucher sales report
- Voucher liability reporting
- PMS / folio integration
- External voucher-provider integration

## 15. Registration and statutory guest reporting

- Guest registration data collection
- Digital registration form
- Digital signature
- Online registration workflow
- Registration data validation
- Guest / occupant association with reservation
- Export or transmission to supported local reporting systems
- Registration status tracking
- Error and missing-data handling
- Audit trail
- Local country-specific configuration

> Statutory reporting requirements differ by jurisdiction. Implement this through configurable country-specific adapters and obtain local legal review.

## 16. Reporting, controlling and business intelligence

### 16.1 Operational reports
- Arrivals
- Departures
- In-house guests
- Room occupancy
- Room status
- Room availability
- Reservations by status
- Reservations by source
- Group bookings
- No-shows
- Cancellations
- Housekeeping status
- Outstanding tasks / exceptions where integrated

### 16.2 Financial reports
- Daily revenue
- Room revenue
- Revenue by department
- Revenue by payment method
- Revenue by channel
- Revenue by market segment
- Tax reports
- Invoice reports
- Open balances
- Deposits
- Refunds
- Cashier closing
- Accounting exports

### 16.3 Commercial and management reports
- Occupancy rate
- ADR
- RevPAR
- Booking pace
- Pickup
- Forecast
- Budget versus actual
- Revenue by room type
- Revenue by source
- Guest segmentation
- Repeat guest analysis
- Length-of-stay analysis
- Cancellation trends
- Channel performance
- Benchmarking via connected services
- Custom report filters
- Export to spreadsheet / PDF where supported

## 17. Integrations and ecosystem

Public CASABLANCA documentation lists integrations across several categories. Exact availability should be checked with the vendor and relevant integration provider.

### 17.1 Distribution and revenue
- Channel managers
- Booking engines
- Revenue-management systems
- Rate-shopping / market intelligence
- Yield-management tools
- OTA and distribution partners

### 17.2 POS and food & beverage
- Restaurant POS
- Bar POS
- Cash register systems
- Consumption / charge posting
- F&B billing systems

### 17.3 Payment and accounting
- Payment terminals
- Online payment providers
- Payment gateways
- Financial accounting systems
- Voucher and loyalty systems

### 17.4 Guest communication and CRM
- CRM platforms
- Newsletter systems
- Guest messaging
- Reputation and review systems
- Guest apps
- Guest service platforms
- SMS gateways

### 17.5 Access, telephony and infrastructure
- Door locks and key-card systems
- Telephone systems
- Internet access control
- IPTV / video-on-demand
- Heating and building automation
- EV charging systems
- Kiosk hardware

### 17.6 Spa, MICE and specialist systems
- Spa and wellness planners
- Event-management systems
- Resource-management systems
- Activity and destination systems

### 17.7 Operational platform connection
- hotelkit integration
- Housekeeping integrations
- Room-status synchronization
- Guest / reservation context exchange
- Repair and room-out-of-order handoff where supported

---

# PART B — HOTELKIT-STYLE HOTEL OPERATIONS PLATFORM

## 18. Team collaboration and communication

### 18.1 Central team workspace
- One platform for hotel employees
- Department-based workspaces
- Property-based workspaces
- Role-based visibility
- Browser access
- Mobile app access
- Notifications
- User profile and preferences
- Search across operational content
- Multi-language interface / translation support
- External-user access where configured

### 18.2 Team chat and messages
- Direct messages
- Group chats
- Department chats
- Property-wide communication
- Message threads
- Comments
- @mentions
- File attachments
- Image attachments
- Read confirmations
- Message notifications
- Searchable communication history
- Pin / bookmark important information
- Notification preferences
- Message retention controls

### 18.3 News and announcements
- Company news
- Property announcements
- Department announcements
- Operational changes
- New employee announcements
- Policy updates
- Event announcements
- Training announcements
- Emergency / urgent notices
- Targeted audience selection
- Read receipts / acknowledgement
- Attachments and links
- Scheduled publication where supported

### 18.4 Shift handovers
- Digital handover records
- Front-office handover
- Department handover
- Shift notes
- Outstanding issues
- Guest-related operational notes
- Follow-up actions
- Assignment to next shift
- Priority / urgency
- Comments and clarification
- Acknowledgement
- Handover history
- Search and filters

### 18.5 Calendar and reminders
- Shared team calendar
- Department calendar
- Property calendar
- Meetings
- Training sessions
- Events
- Maintenance dates
- Recurring reminders
- Task due dates
- Calendar notifications
- Calendar export / print where supported

## 19. Task management and workflow execution

### 19.1 Task creation
- Create task
- Task title and description
- Category
- Department
- Property
- Priority
- Due date and time
- Recurrence
- Assignee
- Multiple assignees
- Responsible department
- Watchers / followers
- Attachments
- Photos
- Comments
- Related room / asset / guest request
- Task template

### 19.2 Task lifecycle
- Open
- Assigned
- Accepted
- In progress
- Waiting / blocked
- Completed
- Verified / approved
- Reopened
- Cancelled
- Overdue
- Escalated
- Completion timestamp
- Completion notes
- Audit history

### 19.3 Task coordination
- Personal task list
- Department task list
- Property-wide task list
- Recurring tasks
- Scheduled tasks
- Delegation
- Task reassignment
- Due-date reminders
- Escalation rules
- Comments and mentions
- Attachments and evidence
- Task dependencies (recommended extension)
- Approval steps (recommended extension)
- Service-level targets (recommended extension)

## 20. Digital checklists and routines

### 20.1 Checklist builder
- Create checklist templates
- Checklist title and description
- Department and role assignment
- Checklist sections
- Required items
- Optional items
- Yes / no items
- Pass / fail items
- Text responses
- Numeric readings
- Photo evidence
- Signature / acknowledgement
- Required comments on failure
- Checklist due date
- Recurrence schedule
- Checklist versioning
- Checklist permissions

### 20.2 Checklist execution
- Daily opening checklist
- Daily closing checklist
- Shift checklist
- Reception checklist
- Housekeeping checklist
- Room cleaning checklist
- Room inspection checklist
- Public-area cleaning checklist
- Maintenance checklist
- Safety inspection checklist
- HACCP / hygiene checklist
- Equipment checklist
- Event preparation checklist
- Employee onboarding checklist
- Completion tracking
- Missing-item alerts
- Failed-item escalation
- Digital evidence
- Checklist history

### 20.3 Walkthroughs and inspections
- Manager-on-duty walkthrough
- Safety walkthrough
- Security walkthrough
- Public-area inspection
- Room inspection
- Facility inspection
- Scheduled inspection routes
- NFC / QR scan to open a checklist or location record
- Timestamped inspection records
- Findings and comments
- Photo evidence
- Corrective task creation
- Follow-up assignment
- Inspection history
- Compliance reporting

## 21. Knowledge management and digital handbook

### 21.1 Handbook structure
- Digital handbook
- Categories and folders
- Department-specific manuals
- Property-wide manuals
- Corporate / group manuals
- Articles and instructions
- Searchable knowledge base
- Tags and keywords
- Full-text search
- Favourite / bookmarked articles
- Role-based access
- Multi-property publishing

### 21.2 SOP and document management
- Standard Operating Procedures (SOPs)
- Work instructions
- Brand standards
- Operating policies
- Emergency procedures
- Cleaning procedures
- Equipment instructions
- Food safety / HACCP guidance
- Check-in and checkout procedures
- Guest service standards
- Ordering and delivery procedures
- Meeting documentation
- Policy acknowledgement
- Article owner
- Review date
- Revision history
- Published / draft status
- Archive old versions

### 21.3 Rich knowledge content
- Text
- Images
- Videos
- Attachments
- Links
- Step-by-step instructions
- Embedded checklists
- Related articles
- NFC tag links to equipment instructions
- QR code links to manuals
- Mobile-friendly content
- Translation support

### 21.4 Onboarding and training
- New employee handbook
- Role-specific onboarding
- Department training material
- Required reading
- Read acknowledgement
- Training checklist
- Assigned learning tasks
- Completion tracking
- Refresher training reminders
- Knowledge ownership

## 22. Housekeeping operations

### 22.1 Housekeeping dashboard
- Room overview
- Room status overview
- Daily cleaning progress
- Departure rooms
- Stayover rooms
- Vacant rooms
- Occupied rooms
- Dirty rooms
- Clean rooms
- Inspected rooms
- Out-of-order rooms
- Out-of-service rooms
- Rush / priority rooms
- VIP rooms
- Rooms with special instructions
- Public-area cleaning overview
- Team workload
- Staff availability
- Work completion statistics

### 22.2 Room assignment and planning
- Daily room allocation
- Drag-and-drop room assignment
- Automatic assignment options
- Assign by employee
- Assign by team
- Assign by floor / room section
- Assign by room category
- Assign by workload
- Capacity per employee
- Estimated cleaning duration
- Minutes- or credits-based planning where configured
- Future room assignment
- Shift-based planning
- Reassignment
- Unassigned-room alerts
- Workload balancing
- External cleaning-provider assignment

### 22.3 Cleaning priorities and rules
- Departure cleaning
- Stayover cleaning
- Rush cleaning
- Early check-in priority
- Late checkout handling
- VIP priority
- Guest preference rules
- Do-not-disturb status
- Green / no-daily-cleaning option
- Custom cleaning intervals
- Linen-change intervals
- Room-category-specific routines
- Special cleaning requests
- Manual cleaning tasks
- Periodic cleaning tasks

### 22.4 Cleaning execution
- Room-specific checklist
- Daily cleaning checklist
- Bathroom checklist
- Bedroom checklist
- Amenities replenishment
- Linen and towel replacement
- Minibar check
- Minibar consumption recording
- Lost-and-found reporting
- Damage reporting
- Maintenance request creation
- Cleaning start / completion timestamps
- Employee notes
- Photo evidence where enabled
- Room completion status
- Inspection request

### 22.5 Room inspection and quality control
- Inspector assignment
- Inspection checklist
- Room readiness verification
- Quality score
- Failed inspection items
- Corrective tasks
- Re-cleaning request
- Inspection timestamp
- Inspector notes
- Room inspection history
- Quality reporting

### 22.6 Room-status synchronization
- PMS reservation context
- Arrival and departure information
- Room occupancy context
- Room status updates
- Real-time status synchronization where integration supports it
- Front-office visibility
- Room-ready notification
- Out-of-order / out-of-service synchronization where supported
- Interface error monitoring

### 22.7 Housekeeping analytics
- Rooms cleaned per employee
- Cleaning duration
- Average cleaning time
- Inspections completed
- Re-cleaning rate
- Room turnaround time
- Daily completion rate
- Workload by shift
- Workload by room category
- Rush-room performance
- Cleaning task compliance
- Productivity trends

## 23. Maintenance and facility management

### 23.1 Repair reporting
- Create repair request
- Report from mobile app
- Report from browser
- Report by any permitted department
- Asset / room / location association
- Repair category
- Priority
- Description
- Photo attachments
- Reporter details
- Timestamp
- Assignment to maintenance team
- Notifications
- Repair history

### 23.2 Repair workflow
- New repair
- Assigned
- Accepted
- In progress
- Waiting for parts / supplier
- Completed
- Verified
- Reopened
- Cancelled
- Priority and escalation
- Technician comments
- Completion notes
- Before / after photos
- Repair duration
- Department notification
- Room availability impact
- Out-of-order handoff to PMS where integrated

### 23.3 Preventive maintenance
- Preventive maintenance plans
- Recurring maintenance tasks
- Calendar-based schedules
- Interval-based schedules
- Meter-reading-based schedules
- Automated reminders
- Assigned technician
- Maintenance checklists
- Completion records
- Timestamped logs
- Overdue maintenance alerts
- Maintenance history
- Equipment service records

### 23.4 Asset management
- Asset register
- Asset name and category
- Asset ID
- Serial number
- Brand and model
- Location
- Purchase and installation date
- Warranty details
- Supplier / service provider
- Manuals and documents
- Photos
- NFC / QR identification
- Maintenance history
- Repair history
- Inspection history
- Asset status
- Lifecycle information
- Replacement planning (**Recommended HMS extension**)

### 23.5 Energy and meter readings
- Meter register
- Electricity readings
- Water readings
- Heating / gas readings
- Consumption records
- Reading timestamps
- Reading employee
- Automated recurring reading tasks
- Consumption history
- Missing-reading alerts
- Anomaly detection (**Recommended HMS extension**)
- Cost and sustainability dashboards (**Recommended HMS extension**)

### 23.6 Facility and public-area routines
- Public-area cleaning
- Plant-room inspection
- Lift / elevator checks
- HVAC checks
- Kitchen equipment checks
- Pool and spa equipment checks
- Fire-safety routine records
- Technical-room walkthroughs
- Common-area repair tracking
- Building-system documentation

## 24. Guest requests and complaints

### 24.1 Guest request intake
- Request creation by Front Office
- Request creation by permitted departments
- Request received from guest-service integration
- Guest / reservation association
- Room association
- Request category
- Request description
- Priority
- Due time
- Assigned department
- Assigned employee
- Attachments and notes

### 24.2 Request fulfilment
- New
- Assigned
- In progress
- Waiting
- Completed
- Verified
- Cancelled
- Notifications
- Comments
- Escalation
- Completion time
- Guest follow-up note
- Request history

### 24.3 Common request categories
- Extra towels
- Extra pillows
- Amenities
- Room service coordination
- Housekeeping request
- Technical issue
- Wake-up request
- Transport request
- Information request
- Special occasion request
- Accessibility assistance
- Lost-property enquiry

### 24.4 Complaint management
- Complaint capture
- Complaint category
- Severity
- Guest and room association
- Description
- Responsible department
- Case owner
- Immediate action
- Escalation
- Resolution notes
- Follow-up action
- Guest recovery record
- Resolution time
- Complaint trend reporting

## 25. Department and role workflows

### 25.1 Front Office
- Shift handover
- Daily checklist
- Guest request tracking
- Complaint tracking
- Housekeeping coordination
- Maintenance coordination
- Arrival and departure follow-up
- Outstanding issue tracking
- Daily reports and announcements

### 25.2 Housekeeping
- Cleaning assignment
- Room checklist
- Inspection
- Lost and found
- Minibar reporting
- Linen tasks
- Maintenance reporting
- Team communication
- Shift handover

### 25.3 Maintenance
- Repair queue
- Preventive maintenance
- Asset instructions
- Meter readings
- Inspection routines
- Technician assignment
- Repair completion
- Maintenance reporting

### 25.4 Food and Beverage
- Opening and closing checklists
- Hygiene / HACCP checklists
- Equipment inspection
- Shift handover
- Stock / delivery documentation
- Maintenance reporting
- Department announcements
- Event coordination

### 25.5 Management
- Property-wide dashboard
- Task and repair overview
- Inspection compliance
- Team announcements
- Shift handover visibility
- Operational statistics
- Escalations
- Multi-department coordination

### 25.6 Human Resources
- Employee onboarding workflows
- Employee handbook
- Department training content
- News and announcements
- Sick-leave notification workflow where configured
- Staff calendar coordination
- Policy acknowledgement
- Employee engagement tools

### 25.7 IT
- IT repair requests
- Device / equipment records
- IT procedures and knowledge articles
- Access and account support workflows
- Device management capabilities where provided
- IT maintenance routines
- IT incident communication

## 26. Employee engagement and ideas

- Idea submission
- Idea categories
- Comments and discussion
- Voting / polls
- Idea status
- Responsible owner
- Implementation tracking
- Employee news feed
- Team updates
- Recognition / positive moments
- Employee participation analytics
- Department-wide feedback

## 27. Mobile application and field operations

- iOS and Android app access
- Browser access on desktop
- Smartphone and tablet layouts
- Secure sign-in
- User-specific notifications
- Configurable notification preferences
- Chat and messages
- Task lists
- Checklist execution
- Repair reporting
- Guest request updates
- Room status updates
- Handbook access
- Photo and file attachments
- NFC / QR access to relevant records
- On-the-go work updates
- Language translation support
- Session and device controls

> Offline-first operation and conflict-safe synchronization are recommended extensions unless verified for the specific vendor configuration.

## 28. Multi-property and corporate operations

- Multiple hotel properties
- Property-specific teams
- Group-wide announcements
- Central knowledge library
- Corporate SOPs
- Brand standards
- Property-level local procedures
- Central task templates
- Cross-property reporting
- Role-based access by property
- Head-office visibility
- Standardized workflows
- External partner access where configured
- Property comparison dashboards (**Recommended HMS extension**)

## 29. Analytics, dashboards and exports

- Task completion dashboard
- Overdue task dashboard
- Repair status dashboard
- Average repair completion time
- Housekeeping progress dashboard
- Cleaning productivity statistics
- Room assignment statistics
- Inspection statistics
- Guest request volume
- Complaint volume
- Response and resolution times
- Department activity
- Employee workload
- Checklist compliance
- Walkthrough compliance
- Preventive maintenance compliance
- Meter-reading history
- Date and property filters
- Department filters
- User filters
- Reports and exports
- Spreadsheet export for supported data
- Calendar export / print
- Automatic reports where configured
- Trend analytics

## 30. Security, administration and governance

Public product information describes secure, GDPR-oriented platform operation and administrative controls. The following is a development checklist; individual controls should be validated against the vendor's current edition and contract.

- User management
- User groups
- Department membership
- Property membership
- Role-based permissions
- External-user permissions
- Authentication controls
- Password policy
- PIN / app access controls where available
- Single sign-on where supported
- Device management controls
- IP restrictions / IP management where supported
- Audit trail
- Data retention settings
- Backup and recovery processes
- Secure cloud hosting
- GDPR data handling
- Export controls
- Account deactivation
- Access revocation
- Support and administration workflows

---

# PART C — UNIFIED HMS PRODUCT BLUEPRINT

## 31. Recommended unified module catalogue

A product combining the functional coverage of both platforms could be organized as follows:

| # | Module | Primary purpose | Source inspiration |
|---:|---|---|---|
| 1 | Dashboard | Hotel-wide operational and commercial overview | Both |
| 2 | Property Setup | Hotel, building, floor, room and department configuration | PMS |
| 3 | Reservations | Individual, group and corporate bookings | CASABLANCA |
| 4 | Room Plan | Visual occupancy and room allocation | CASABLANCA |
| 5 | Front Office | Check-in, in-house guest service and checkout | CASABLANCA |
| 6 | Guest CRM | Guest profiles, preferences, history and segmentation | CASABLANCA |
| 7 | Rates & Packages | Rate plans, seasons, restrictions and packages | CASABLANCA |
| 8 | Booking Engine | Direct website reservations | CASABLANCA |
| 9 | Channel Manager | OTA distribution and synchronization | CASABLANCA |
| 10 | Billing & Folios | Charges, invoices, deposits and settlements | CASABLANCA |
| 11 | Payment | Payment gateway and terminal integrations | CASABLANCA |
| 12 | Guest Portal / App | Digital guest journey and self-service | CASABLANCA |
| 13 | Housekeeping | Room allocation, cleaning, inspection and room status | Both |
| 14 | Maintenance | Repair requests and work orders | hotelkit |
| 15 | Preventive Maintenance | Scheduled service and inspection routines | hotelkit |
| 16 | Asset Management | Equipment register, manuals and service history | hotelkit |
| 17 | Task Management | Cross-department operational tasks | hotelkit |
| 18 | Checklists | Daily routines, inspections and compliance | hotelkit |
| 19 | Team Communication | Chat, news, announcements and handovers | hotelkit |
| 20 | Knowledge Base | SOPs, manuals, instructions and training | hotelkit |
| 21 | Guest Requests | Request intake, assignment and resolution | hotelkit |
| 22 | Complaint Management | Service recovery and complaint tracking | hotelkit |
| 23 | MICE / Events | Seminar, banquet and conference operations | CASABLANCA |
| 24 | Spa & Wellness | Treatments, staff, rooms and bookings | CASABLANCA |
| 25 | Resource Management | Facilities, equipment and rentable objects | CASABLANCA |
| 26 | Gift Vouchers | Voucher sales, balances and redemption | CASABLANCA |
| 27 | Employee Workspace | Employee tasks, training and engagement | hotelkit |
| 28 | Reports & Analytics | Commercial and operational intelligence | Both |
| 29 | Integrations | PMS, POS, OTA, payment, lock and messaging connections | Both |
| 30 | Multi-Property Management | Central group control and property-level operations | Both |
| 31 | Administration & Security | Users, roles, permissions, audit and compliance | Both |

## 32. Recommended user roles and permissions

### 32.1 Executive and management
- Platform super administrator
- Hotel group administrator
- Hotel owner
- General manager
- Hotel manager
- Department head
- Finance manager
- Revenue manager
- Operations manager

### 32.2 Guest-facing operations
- Front-office manager
- Receptionist
- Night auditor
- Reservations agent
- Guest relations officer
- Concierge
- Sales / events coordinator

### 32.3 Hotel operations
- Executive housekeeper
- Housekeeping supervisor
- Room attendant
- Public-area cleaner
- Maintenance manager
- Maintenance technician
- Spa manager
- Spa therapist
- Restaurant manager
- F&B employee
- Store / inventory employee

### 32.4 Support and administration
- HR manager
- HR employee
- IT administrator
- Accountant
- External service provider
- Auditor / read-only user

### 32.5 Guest access
- Guest account
- Booking reference-based guest access
- Guest portal user

**Permission design requirements**
- Role-based access control (RBAC)
- Property-level data isolation
- Department-level visibility
- Record-level permissions for sensitive data
- Separate guest and employee authentication
- Permission inheritance with explicit overrides
- Approval permissions for financial corrections
- Audit logs for sensitive actions
- Temporary access for external contractors

## 33. Core data entities

A suggested initial domain model:

### Property and inventory
- Organization
- Property
- Building
- Floor
- Room
- RoomType
- RoomAmenity
- RoomStatus
- RoomBlock
- Resource
- ResourceBooking

### Reservations and guests
- Guest
- GuestProfile
- Company
- TravelAgent
- Reservation
- ReservationGuest
- ReservationRoom
- ReservationRate
- ReservationPackage
- ReservationNote
- ReservationTrace
- GroupBooking
- Allotment
- RatePlan
- RateCalendar
- Availability
- BookingChannel

### Finance
- Folio
- FolioEntry
- Invoice
- InvoiceLine
- Payment
- Refund
- Deposit
- TaxRule
- PaymentMethod
- CashierSession

### Operations
- Employee
- Department
- Shift
- Task
- TaskComment
- Checklist
- ChecklistTemplate
- ChecklistRun
- ChecklistResponse
- Handover
- Announcement
- Message
- CalendarEvent
- KnowledgeArticle
- ArticleVersion

### Housekeeping and maintenance
- CleaningAssignment
- CleaningRoutine
- RoomInspection
- RepairOrder
- MaintenancePlan
- MaintenanceSchedule
- Asset
- AssetDocument
- Meter
- MeterReading
- LostFoundItem
- MinibarRecord

### Guest service
- GuestRequest
- GuestComplaint
- ServiceRecovery
- GuestMessage
- GuestFeedback

### Specialist modules
- Event
- EventSpace
- EventSession
- SpaService
- SpaAppointment
- Therapist
- Voucher
- VoucherTransaction

### Platform and integration
- User
- Role
- Permission
- AuditLog
- Notification
- Integration
- IntegrationCredential
- WebhookEndpoint
- SyncJob
- ExternalReference
- FileAttachment

## 34. Recommended system architecture

This is a suggested implementation architecture, not a description of either vendor's internal architecture.

### 34.1 Application layers
1. **Web application:** responsive admin and staff interface.
2. **Mobile application / PWA:** housekeeping, maintenance, checklists and team communication.
3. **Guest portal:** online check-in, guest information, requests and digital documents.
4. **API layer:** authenticated REST APIs, webhook endpoints and integration adapters.
5. **Domain services:** reservations, inventory, folios, housekeeping, tasks, maintenance and communications.
6. **Data layer:** relational database for transactional records, object storage for files and a cache for high-read workloads.
7. **Async processing:** queues for notifications, imports, exports, scheduled tasks and external synchronization.
8. **Analytics layer:** reporting read models and operational dashboards.

### 34.2 Suggested domain boundaries
- Identity and access
- Organization and property
- Inventory and room planning
- Reservation and availability
- Guest CRM
- Front office
- Folio and finance
- Distribution
- Guest journey
- Housekeeping
- Task and workflow engine
- Communication
- Knowledge management
- Maintenance and assets
- Guest service
- MICE and resources
- Spa and wellness
- Reporting
- Integration management

### 34.3 Integration principles
- Use stable internal IDs and preserve external IDs.
- Define one system of record for each data domain.
- Use idempotency keys for incoming reservations and payment events.
- Record synchronization attempts and failures.
- Provide retry queues and dead-letter handling.
- Avoid silent overwrites of room status and reservation data.
- Track source system and last-synchronized timestamp.
- Support webhooks where partner APIs permit.
- Use scheduled reconciliation for integrations that are not event-driven.
- Keep payment card data with certified payment providers; do not store raw card details.
- Apply least-privilege credentials and rotate secrets.
- Log administrative and financial changes.

### 34.4 Example integration events
- `reservation.created`
- `reservation.updated`
- `reservation.cancelled`
- `guest.checked_in`
- `guest.checked_out`
- `room.status_changed`
- `room.cleaning_assigned`
- `room.cleaning_completed`
- `room.inspection_failed`
- `repair.created`
- `repair.completed`
- `guest_request.created`
- `guest_request.resolved`
- `folio.charge_posted`
- `payment.completed`
- `event.booking_confirmed`
- `spa.appointment_created`

## 35. Non-functional requirements for a production HMS

### Reliability and performance
- Transaction-safe reservation and folio operations
- Concurrency control for room inventory
- Protection against double booking
- Idempotent integration endpoints
- Queue-based background processing
- Monitoring and alerting
- Defined recovery objectives
- Tested backup restoration
- Graceful handling of third-party outages

### Security and privacy
- TLS for data in transit
- Encryption at rest
- Secure password hashing
- MFA for privileged accounts
- RBAC and property-level isolation
- Audit logging
- Session management
- Rate limiting
- Secure file uploads
- Data minimization
- Configurable retention and deletion workflows
- GDPR data-subject request workflows
- Privacy notices and consent records where required
- Payment-provider tokenization
- Regular dependency and vulnerability updates

### Usability
- Responsive desktop, tablet and mobile interfaces
- Fast room-plan interaction
- Simple workflows for non-technical staff
- Accessible design
- Multi-language UI
- Configurable date, time and currency formats
- Clear error messages
- Search and filters across operational records
- Keyboard-friendly front-desk workflows
- High-contrast status indicators

### Localization
- Multiple languages
- Multiple currencies
- Property-local time zones
- Country-specific tax rules
- Country-specific guest registration adapters
- Local invoice requirements
- Configurable business and holiday calendars

---

# PART D — DEVELOPMENT PRIORITIES

## 36. Suggested implementation roadmap

### Phase 1 — Core PMS foundation
- Organization and property setup
- Buildings, floors, room types and rooms
- Users, departments and permissions
- Guest database
- Reservation management
- Room plan
- Availability and rate basics
- Front-desk arrivals and departures
- Check-in and checkout
- Folios and basic invoicing
- Essential reports
- Audit logs

### Phase 2 — Hotel operations
- Housekeeping dashboard
- Room assignment
- Cleaning checklists
- Room inspections
- Room-status synchronization
- Maintenance requests
- Repair workflow
- Task management
- Shift handovers
- Notifications
- Staff mobile/PWA experience

### Phase 3 — Guest journey and distribution
- Booking engine
- Channel manager integration
- Online check-in
- Guest portal
- Digital registration and signature
- Payment gateway
- Digital invoices
- Guest requests
- Guest messaging
- Correspondence automation

### Phase 4 — Collaboration and knowledge
- Team chat
- News and announcements
- Digital handbook
- SOP versioning
- Calendar and reminders
- Walkthroughs
- NFC / QR workflows
- Employee onboarding
- Polls and ideas

### Phase 5 — Specialist hotel modules
- MICE and events
- Spa and wellness
- Object and resource management
- Gift vouchers
- Minibar
- Lost and found
- Asset management
- Preventive maintenance
- Meter readings and energy reporting

### Phase 6 — Advanced commercial intelligence
- Revenue management integrations
- Forecasting
- Benchmarking
- Advanced analytics
- Multi-property dashboards
- Corporate policy and SOP management
- Automated operational reports
- Advanced workflow automation

## 37. MVP recommendation

For a first sellable release, do not attempt to implement every specialist module at once. Prioritize the smallest complete hotel workflow:

1. Property, room and user setup
2. Guest profiles
3. Reservation creation and modification
4. Visual room plan
5. Check-in and checkout
6. Folio, payment recording and invoice
7. Housekeeping room status and assignments
8. Maintenance / repair requests
9. Staff tasks and checklists
10. Shift handovers and announcements
11. Basic management reports
12. Backup, audit and access controls

A hotel should be able to manage a normal day—from booking through departure and room turnover—without depending on spreadsheets for the core workflow.

## 38. Important product decisions before development

- Single-property first or multi-property from day one?
- Cloud-only or hybrid desktop/cloud?
- PMS as a modular monolith or separately deployed domain services?
- Which country is the first launch market?
- Which local guest-registration and tax integrations are mandatory?
- Which channel manager / OTA connections are commercially available?
- Which payment providers and terminals are supported?
- Is the guest app a PWA, native app or both?
- Which PMS events must synchronize with housekeeping?
- Which staff workflows must work offline?
- How will hotel groups isolate property data?
- What is the backup and disaster-recovery policy?
- Which reports are required by owners, GMs, finance and department heads?

---

# PART E — SOURCE REGISTER

The following public sources informed the feature inventory. Vendor pages may change over time; verify current availability, product naming and package entitlements directly with the vendors before using this document for procurement or competitive claims.

## CASABLANCA sources

1. **CASABLANCA official website** — product positioning, PMS, CRM, distribution, digital guest journey, payment, housekeeping, MICE, spa, reporting and integrations.  
   https://www.casablanca.at/

2. **CASABLANCA Hotel PMS** — overview of PMS workflows and connected product areas.  
   https://www.casablanca.at/software/hotel-pms/

3. **CASABLANCA Extensions** — event, object, spa, cloud PMS and guest-app extensions.  
   https://www.casablanca.at/software/erweiterungen/

4. **CASABLANCA Cloud module documentation** — enquiry manager, booking engine, digital kiosk, digital signature, guest app, voucher management, homepage booking, housekeeping app, correspondence manager, live invoice overview, newsletter management, online check-in, online registration, online room plan and Wave & Agent Space.  
   https://docs.casablanca.at/cloud/module/

5. **CASABLANCA Desktop module documentation** — voucher management, allotment management, object management, seminar/banquet/congress management and spa/wellness management.  
   https://docs.casablanca.at/desktop/module/

6. **CASABLANCA interface documentation** — examples of distribution, POS, payment, accounting, CRM, guest communication, access-control, telephony, internet, wellness and other integrations.  
   https://docs.casablanca.at/desktop/interfaces/

7. **CASABLANCA FAQ and documentation** — desktop and cloud product documentation.  
   https://docs.casablanca.at/faq/

## hotelkit sources

8. **hotelkit official website** — operations platform, collaboration, housekeeping, facility management and multi-property overview.  
   https://hotelkit.net/

9. **hotelkit Collaboration** — chat, social feed, tasks, checklists, walkthroughs, guest requests, complaints, handbook and analytics.  
   https://hotelkit.net/products/collaboration/

10. **hotelkit Housekeeping** — daily planning, room allocation, cleaning priorities, checklists, room status, minibar and lost-and-found workflows.  
    https://hotelkit.net/products/housekeeping/

11. **hotelkit Housekeeping solution** — cleaning workflows, room history, VIP priorities, external cleaning providers, linen intervals, inspections and PMS integration.  
    https://hotelkit.net/solutions/cleaning-workflows/

12. **hotelkit Maintenance** — repair orders, equipment information, preventive maintenance, recurring tasks, meter readings and NFC workflows.  
    https://hotelkit.net/solutions/maintenance/

13. **hotelkit Knowledge Management** — SOPs, digital handbook, HACCP guidance, instructions, images/videos and NFC-linked documentation.  
    https://hotelkit.net/solutions/sop-knowledge-management/

14. **hotelkit Team Communication** — handovers, announcements, notifications, comments, read confirmations, calendar, reminders and translation.  
    https://hotelkit.net/solutions/team-communication/

15. **hotelkit Front Office** — front-office coordination, task visibility, guest requests and digital handovers.  
    https://hotelkit.net/solutions/front-office/

16. **hotelkit App** — mobile access, configurable notifications, team chat, checklists, repair reporting and task progress.  
    https://hotelkit.net/hotelkit-app/

17. **hotelkit FAQ** — product overview, access, data protection and export guidance.  
    https://hotelkit.net/faq/

18. **hotelkit feature comparison example** — additional examples of housekeeping routines, room assignment, inspections, security walks, analytics, administration and integration capabilities.  
    https://clients.hotelkit.net/radisson/table-hotelkit-access-vs-radisson-operations-app/

---

## 39. Final scope statement

This specification combines the publicly visible functional areas of CASABLANCA hotelsoftware and hotelkit into one development-oriented catalogue. It should be used as:

- A competitor capability map
- A requirements backlog seed
- A module-planning document
- A basis for database and API design
- A reference for MVP prioritization

It is **not** a vendor-certified feature parity checklist. Some capabilities are optional modules, some depend on external integrations, and some recommended extensions are proposed product requirements rather than verified features of either application.
