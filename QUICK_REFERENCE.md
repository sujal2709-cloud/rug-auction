# 🎯 Quick Reference Guide - Admin Panel & Seller Portal

## 🔗 Access URLs

| Feature             | URL                    | Purpose                      |
| ------------------- | ---------------------- | ---------------------------- |
| **Admin Dashboard** | `/admin/dashboard`     | View stats & recent activity |
| **Pending Rugs**    | `/admin/pending-rugs`  | Review & approve submissions |
| **Approved Rugs**   | `/admin/approved-rugs` | Edit & manage collection     |
| **Messages**        | `/admin/messages`      | Read seller inquiries        |
| **Seller Portal**   | `/seller/submit-rug`   | Submit rugs & send messages  |

---

## 📊 Admin Dashboard

```
┌─────────────────────────────────────────┐
│          ADMIN DASHBOARD STATS          │
├─────────────────────────────────────────┤
│ ✅ Total Approved   📤 Total Pending    │
│ 💬 Total Messages   🔔 Unread Messages  │
├─────────────────────────────────────────┤
│          RECENT PENDING RUGS            │
│  • Rug name                             │
│  • Seller: John Doe                     │
│  • Submitted: 04/10/2026                │
├─────────────────────────────────────────┤
│          RECENT MESSAGES                │
│  • Ahmed Khan: How long...              │
│  • Fatima Hassan: Can I update...       │
├─────────────────────────────────────────┤
│          QUICK ACTIONS                  │
│ [Review Pending Rugs] [Manage Rugs]     │
│ [Check Messages]      [Seller Form]     │
└─────────────────────────────────────────┘
```

---

## ✅ Approving a Rug

**Step-by-step**:

1. Navigate to `/admin/pending-rugs`
2. Review rug card (image, name, price, seller)
3. Click **"✓ Approve"** button
4. Confirm in dialog: "Are you sure?"
5. Click **"Approve"** to confirm
6. ✅ Toast notification: "Rug approved!"
7. Rug moves to Approved Rugs collection
8. Removed from Pending Rugs

---

## ❌ Rejecting a Rug

**Step-by-step**:

1. Navigate to `/admin/pending-rugs`
2. Click **"✕ Reject"** button on rug card
3. Confirm in dialog: "Are you sure?"
4. Click **"Reject"** to confirm
5. ❌ Toast notification: "Rug rejected"
6. Rug removed from Pending Rugs

---

## ✏️ Editing an Approved Rug

**Step-by-step**:

1. Navigate to `/admin/approved-rugs`
2. Click **"✏️ Edit"** button on rug card
3. Card transforms into edit form
4. Modify fields:
   - Name
   - Price
   - Size
   - Material
   - Description
5. Click **"✓ Save"** to save changes
6. Or click **"✕ Cancel"** to discard
7. ✅ Toast: "Rug updated successfully"

---

## 🗑️ Deleting an Approved Rug

**Step-by-step**:

1. Navigate to `/admin/approved-rugs`
2. Click **"🗑️ Delete"** button
3. Confirmation dialog appears (dangerous action - RED)
4. Click **"Delete"** to confirm permanent removal
5. ✅ Toast: "Rug deleted successfully"
6. Rug removed from collection

---

## 💬 Reading Seller Messages

**Step-by-step**:

1. Navigate to `/admin/messages`
2. View message list on left panel
3. Click message to select
4. View full message in right panel
5. See sender name and timestamp
6. Optional: Mark as read/unread
7. Optional: Delete message

**Filter Messages**:

- **All**: Show all messages
- **Unread**: 🔴 New messages only
- **Read**: ✅ Already read messages

---

## 📤 Submitting a Rug (Seller)

**Step-by-step**:

1. Navigate to `/seller/submit-rug`
2. Click **"📤 Submit Rug"** tab
3. Fill required fields (\*):
   - Seller Name
   - Rug Name
   - Price (format: "$500")
   - Size (format: "6x9 ft")
   - Material (dropdown)
4. Fill optional fields:
   - Image URL
   - Description
5. Click **"📤 Submit Rug for Review"**
6. ✅ Toast: "Rug submitted successfully!"
7. Form resets
8. Rug appears in `/admin/pending-rugs` for review

**Material Options**:

- Wool, Silk, Cotton
- Wool & Cotton, Silk & Wool
- Synthetic, Jute

---

## 💬 Sending a Message (Seller)

**Step-by-step**:

1. Navigate to `/seller/submit-rug`
2. Click **"💬 Send Message"** tab
3. Fill required fields (\*):
   - Your Name
   - Message
4. Click **"💬 Send Message"**
5. ✅ Toast: "Message sent successfully!"
6. Form resets
7. Message appears in `/admin/messages` for admin review

---

## 📱 Sidebar Navigation

The sidebar shows:

- Current page indicator (highlighted)
- Badge with pending item count
- Color-coded icons
- Collapse/expand toggle (« / »)

**Navigation Items**:

- 📊 Dashboard
- ⏳ Pending Rugs (badge shows pending count)
- ✅ Approved Rugs (badge shows approved count)
- 💬 Messages (badge shows unread count)

---

## 🔔 Notification Badges

| Badge            | Location              | Meaning                        |
| ---------------- | --------------------- | ------------------------------ |
| Red number badge | Sidebar item          | Count of items in this section |
| Yellow card      | Pending Rugs section  | Rug awaiting approval          |
| Green card       | Approved Rugs section | Rug approved                   |
| Red label        | Message preview       | Unread message                 |

---

## ⌨️ Keyboard Shortcuts (Future)

```
Coming Soon:
Ctrl + P   → Go to Pending Rugs
Ctrl + A   → Go to Approved Rugs
Ctrl + M   → Go to Messages
Ctrl + D   → Go to Dashboard
```

---

## 🎨 UI Elements Reference

### Buttons

| Button    | Color | Action                       |
| --------- | ----- | ---------------------------- |
| ✓ Approve | Green | Move pending rug to approved |
| ✕ Reject  | Red   | Remove pending rug           |
| ✏️ Edit   | Blue  | Edit approved rug            |
| 🗑️ Delete | Red   | Delete approved rug          |
| ✓ Save    | Green | Save rug edits               |
| ✕ Cancel  | Gray  | Cancel edits                 |

### Toast Notifications

| Type    | Color | Example                           |
| ------- | ----- | --------------------------------- |
| Success | Green | "Rug approved successfully!"      |
| Error   | Red   | "Please fill all required fields" |
| Info    | Blue  | (Reserved for future)             |

### Status Badges

| Badge       | Color  | Meaning           |
| ----------- | ------ | ----------------- |
| ⏳ Pending  | Yellow | Awaiting approval |
| ✅ Approved | Green  | In collection     |
| NEW         | Red    | Unread message    |

---

## 🚨 Common Actions

### Workflow 1: Complete Rug Approval

```
1. See badge: Pending Rugs (3) ← New submissions
2. Click "Pending Rugs"
3. Review 3 rug cards
4. Click "✓ Approve" on first rug
5. Confirm → Toast shows success
6. Repeat for other rugs
7. See badge update as you approve
8. When complete: Pending Rugs (0) ✓
```

### Workflow 2: Manage Collection

```
1. Click "Approved Rugs"
2. See all approved rugs
3. Need to update price? Click "✏️ Edit"
4. Change price, click "✓ Save"
5. Need to remove? Click "🗑️ Delete"
6. Confirm deletion
7. Continue managing collection
```

### Workflow 3: Check Messages

```
1. See badge: Messages (2 unread) ← Red badge
2. Click "Messages"
3. Click unread message (red label)
4. Read full message
5. Click "Mark as Read"
6. Or click "Delete" to remove
7. Badge updates: Messages (1 unread)
```

---

## 📊 Data Examples

### Rug Submission Example

```
Seller Name:    Ahmed Khan
Rug Name:       Traditional Persian Carpet
Price:          $650
Size:           8x10 ft
Material:       Wool
Description:    Handwoven Persian carpet with
                traditional geometric patterns.
                Excellent condition.
Image URL:      https://example.com/rug1.jpg
```

### Message Example

```
From:           Fatima Hassan
Date/Time:      04/10/2026 3:45 PM
Message:        "Can I update the price of my
                submitted rug before approval?
                I'd like to reduce it to $400."
Status:         Unread (🔴 NEW badge)
```

---

## 🎓 Training Checklist

- [ ] Can access admin dashboard
- [ ] Can approve pending rugs
- [ ] Can reject pending rugs
- [ ] Can edit approved rugs
- [ ] Can delete approved rugs
- [ ] Can read seller messages
- [ ] Can filter messages
- [ ] Understand confirmation dialogs
- [ ] Know what toast notifications mean
- [ ] Can sell rugs as seller
- [ ] Can send messages as seller

---

## 💡 Tips & Tricks

1. **Batch Review**: Open Pending Rugs and work through all submissions at once
2. **Filter Messages**: Use filter tabs to focus on unread messages
3. **Check Dashboard**: Start each session with dashboard to see what needs attention
4. **Use Sidebar**: Collapse sidebar for more screen space when editing
5. **Confirm Everything**: Always confirm critical actions (approve/reject/delete)
6. **Check Notifications**: Red badges indicate items needing attention

---

**Last Updated**: April 11, 2026  
**Version**: 1.0
