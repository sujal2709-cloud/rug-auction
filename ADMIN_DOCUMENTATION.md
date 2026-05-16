# 🏛️ RUG AUCTION Admin Panel Documentation

## Overview

The Admin Panel is a comprehensive marketplace management system for the Rug Auction platform. It allows administrators to manage seller submissions, approve/reject rugs, and communicate with sellers—all from a centralized dashboard.

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [Features](#features)
3. [Admin Pages](#admin-pages)
4. [Seller Features](#seller-features)
5. [Data Structure](#data-structure)
6. [API Integration Guide](#api-integration-guide)
7. [Customization](#customization)

---

## 🚀 Quick Start

### Accessing the Admin Panel

1. **Dashboard**: Navigate to `/admin/dashboard`
2. **Pending Rugs**: Navigate to `/admin/pending-rugs`
3. **Approved Rugs**: Navigate to `/admin/approved-rugs`
4. **Messages**: Navigate to `/admin/messages`

### Seller Portal

- **Submit Rug**: Navigate to `/seller/submit-rug`

---

## ✨ Features

### Admin Features

- **Dashboard Overview**: View statistics and recent activity
- **Pending Rug Approval**: Review and approve/reject seller submissions
- **Rug Management**: Edit and delete approved rugs
- **Message Management**: Read, mark as read/unread, and delete seller messages
- **Notification Badges**: Real-time indicators for pending items
- **Confirmation Dialogs**: Safety confirmations for critical actions
- **Toast Notifications**: Success/error feedback messages
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Collapsible Sidebar**: Space-efficient navigation

### Seller Features

- **Rug Submission**: Submit rugs with detailed information
- **Message Sending**: Send inquiries to admin
- **Status Tracking**: See submission status

---

## 📄 Admin Pages

### 1. Dashboard (`/admin/dashboard`)

**Overview**: Central hub with key metrics and recent activity

**Stats Displayed**:

- Total Approved Rugs
- Total Pending Rugs
- Total Messages
- Unread Messages

**Features**:

- Quick access cards to all admin sections
- Recent pending rugs list
- Recent messages list
- Quick action buttons

**Usage**:

- Monitor overall marketplace health
- Get quick updates on pending items
- Access all sections with one click

---

### 2. Pending Rugs (`/admin/pending-rugs`)

**Overview**: Review rugs awaiting approval

**Features**:

- Search and filter functionality
- Detailed rug preview cards
- Seller information display
- Submission date tracking
- Approve button (moves rug to approved collection)
- Reject button (removes from pending)
- Confirmation dialogs for security

**Workflow**:

1. Review rug details, images, and seller info
2. Click "Approve" to add to collection
3. Or click "Reject" to remove from pending
4. Confirm action in dialog
5. Toast notification confirms action

---

### 3. Approved Rugs (`/admin/approved-rugs`)

**Overview**: Manage rugs in active collection

**Features**:

- Edit rug information (name, price, size, material, description)
- Delete rugs from collection
- View seller information
- Inline editing with save/cancel
- Confirmation dialogs for deletion

**Workflow**:

1. Click "Edit" on any rug card
2. Modify details in the inline form
3. Click "Save" to update
4. Or click "Delete" for permanent removal
5. Confirm deletion in dialog

---

### 4. Messages (`/admin/messages`)

**Overview**: Communicate with sellers

**Features**:

- Message list with sender information
- Filter by: All, Unread, Read
- Message preview in list
- Full message view in detail panel
- Mark as read/unread
- Delete messages
- Timestamps for all messages
- Unread indicator badge

**Workflow**:

1. Click filter tabs to sort messages
2. Click message in list to view details
3. Read full message in right panel
4. Mark as read if needed
5. Click Delete to remove message
6. Prepare reply section (coming soon)

---

## 👥 Seller Features

### Seller Portal (`/seller/submit-rug`)

**Two-Tab Interface**:

#### Tab 1: Submit Rug

- **Seller Name** (required): Your name or business
- **Rug Name** (required): Name of the rug
- **Price** (required): Asking price in format like "$500"
- **Size** (required): Dimensions like "6x9 ft"
- **Material** (required): Select from dropdown
- **Image URL** (optional): Link to rug image
- **Description**: Detailed rug description

**Validation**:

- All required fields must be filled
- Toast notification shows confirmation
- Form resets after successful submission

**Material Options**:

- Wool
- Silk
- Cotton
- Wool & Cotton
- Silk & Wool
- Synthetic
- Jute

#### Tab 2: Send Message

- **Your Name** (required): Seller name
- **Message** (required): Your message to admin

**Use Cases**:

- Ask about approval process
- Request price updates
- Inquire about submission status
- Submit bulk rugs

---

## 📊 Data Structure

### Pending Rug Object

```javascript
{
  id: "pending_001",                    // Unique identifier
  name: "Modern Turkish Kilim",         // Rug name
  price: "$350",                        // Price
  size: "6x9 ft",                       // Dimensions
  material: "Wool",                     // Material type
  image: "https://...",                 // Image URL
  description: "Beautiful modern...",   // Description
  sellerName: "Ahmed Khan",             // Seller name
  status: "pending",                    // Status
  createdAt: Date,                      // Submission date
}
```

### Approved Rug Object

```javascript
{
  // Same as pending rug, but:
  status: "approved",                   // Status is approved
  // Can be edited and deleted
}
```

### Message Object

```javascript
{
  id: "msg_001",                        // Unique ID
  sellerName: "Ahmed Khan",             // Sender name
  message: "How long does approval...", // Message text
  createdAt: Date,                      // Send time
  isRead: false,                        // Read status
}
```

---

## 🔌 API Integration Guide

### Current Implementation

The admin panel uses **React Context** for state management with mock data. To integrate with a real backend:

### Step 1: Update AdminContext.jsx

Replace mock data with API calls:

```javascript
// Example: Replace INITIAL_PENDING_RUGS with API call
useEffect(() => {
  const fetchPendingRugs = async () => {
    try {
      const response = await fetch("/api/rugs/pending");
      const data = await response.json();
      setPendingRugs(data);
    } catch (error) {
      console.error("Error fetching pending rugs:", error);
    }
  };

  fetchPendingRugs();
}, []);
```

### Step 2: API Endpoints Required

```
GET    /api/rugs/pending      - Get all pending rugs
GET    /api/rugs/approved     - Get all approved rugs
POST   /api/rugs/approve      - Approve a rug
POST   /api/rugs/reject       - Reject a rug
PUT    /api/rugs/:id          - Update rug details
DELETE /api/rugs/:id          - Delete a rug

GET    /api/messages          - Get all messages
POST   /api/messages          - Create new message
PUT    /api/messages/:id      - Update message (mark as read)
DELETE /api/messages/:id      - Delete message

POST   /api/rugs/submit       - Seller submit rug
POST   /api/messages/send     - Seller send message
```

### Step 3: Update Methods

Replace context methods with API calls:

```javascript
const approveRug = useCallback(async (rugId) => {
  try {
    await fetch(`/api/rugs/approve`, {
      method: "POST",
      body: JSON.stringify({ rugId }),
    });
    // Update state
    showToast("success", "Rug approved!");
  } catch (error) {
    showToast("error", "Failed to approve rug");
  }
}, []);
```

---

## 🎨 Customization

### Colors

Edit color scheme in component files:

```jsx
// Brown/Gold theme (current)
bg-[#5B2E1E]  // Primary brown
bg-[#7a3e2f]  // Secondary brown
bg-yellow-500 // Accent

// Change to custom colors:
bg-blue-600
bg-green-500
// etc.
```

### Adding New Fields to Rug Submission

1. Add field to form in `SellerSubmitRug.jsx`
2. Update `formData` state
3. Add to `submitRug()` call
4. Update rug object structure in `AdminContext.jsx`

Example:

```jsx
// In formData
condition: ""

// In form
<input
  name="condition"
  value={formData.condition}
  onChange={handleFormChange}
/>

// In submitRug
submitRug({
  ...
  condition: formData.condition,
  ...
})
```

### Notification Customization

Edit toast duration in `AdminContext.jsx`:

```javascript
// Default 3 seconds
setTimeout(() => setToast(null), 3000);

// Change to 5 seconds
setTimeout(() => setToast(null), 5000);
```

### Sidebar Navigation

Add new routes in `AdminLayout.jsx`:

```javascript
const navItems = [
  // ... existing items
  {
    path: "/admin/analytics",
    label: "Analytics",
    icon: "📈",
  },
];
```

---

## 🔐 Security Considerations

### Current Implementation (Development)

- Mock data for testing
- No authentication required
- All data stored in browser memory

### Production Deployment

Before deploying to production:

1. **Add Authentication**: Implement login system

   ```javascript
   // Protect admin routes
   <Route path="/admin/*" element={<PrivateAdminRoute />} />
   ```

2. **Backend Validation**: Validate all submissions on server
3. **User Roles**: Implement role-based access
4. **Audit Logging**: Track all admin actions
5. **Rate Limiting**: Prevent abuse
6. **CORS Configuration**: Secure API endpoints

---

## 🐛 Troubleshooting

### Issue: Routes not working

- Ensure routes are defined in `App.jsx`
- Check URL paths match route definitions
- Verify React Router is properly configured

### Issue: Data not persisting

- Current implementation uses state (in-memory)
- Data will reset on page refresh
- Implement backend for persistence

### Issue: Toasts not showing

- Ensure `Toast` component is rendered in `App.jsx`
- Check CSS is being applied
- Verify `useAdmin()` context is available

### Issue: Images not loading

- Use valid image URLs
- Check CORS policies
- Use placeholder URLs for testing

---

## 📦 File Structure

```
src/
├── context/
│   └── AdminContext.jsx          # State management
├── components/
│   ├── admin/
│   │   └── AdminLayout.jsx       # Layout wrapper
│   ├── Toast.jsx                 # Toast notifications
│   └── ConfirmDialog.jsx         # Confirmation box
├── pages/
│   ├── admin/
│   │   ├── AdminDashboard.jsx    # Dashboard
│   │   ├── PendingRugs.jsx       # Pending rugs
│   │   ├── ApprovedRugs.jsx      # Approved rugs
│   │   └── Messages.jsx          # Messages
│   └── SellerSubmitRug.jsx       # Seller portal
└── App.jsx                        # Routes & providers
```

---

## 🎯 Best Practices

1. **Consistent Naming**: Use clear, descriptive names
2. **Reusable Components**: Create components for repeated UI
3. **Error Handling**: Always handle API errors gracefully
4. **Loading States**: Show loading indicators for async operations
5. **Form Validation**: Validate before submitting
6. **Mobile Responsive**: Test on different screen sizes
7. **Accessibility**: Include proper labels and ARIA attributes
8. **Testing**: Test all approval/rejection workflows

---

## 📞 Support

For issues or questions:

1. Check the troubleshooting section
2. Review the code comments
3. Check the GitHub issues
4. Contact the development team

---

## 🚀 Future Enhancements

- [ ] Admin user authentication
- [ ] Advanced filtering and search
- [ ] Bulk operations
- [ ] Analytics and reports
- [ ] Message reply system
- [ ] Email notifications
- [ ] Image upload (instead of URL)
- [ ] Audit logs
- [ ] Multiple admin levels
- [ ] Seller dashboard

---

**Version**: 1.0  
**Last Updated**: April 2026  
**License**: MIT
