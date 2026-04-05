# Finance Dashboard UI

A modern, responsive finance dashboard built with React, TypeScript, and Tailwind CSS. This application helps users track their financial transactions, visualize spending patterns, and gain insights into their financial health.

## 🌟 Features

### Core Functionality

#### 1. Dashboard Overview
- **Summary Cards**: Display total balance, current month income, and expenses with month-over-month comparison
- **Balance Trend Chart**: Line chart showing balance evolution over time
- **Spending by Category Chart**: Pie chart visualizing expense distribution
- **Recent Transactions**: Quick view of the latest 5 transactions

#### 2. Transactions Management
- **Complete Transaction List**: Sortable and filterable table view
- **Advanced Filtering**: Filter by type (income/expense), category, and search term
- **Sorting Options**: Sort by date or amount in ascending/descending order
- **CRUD Operations** (Admin only):
  - Add new transactions
  - Edit existing transactions
  - Delete transactions with confirmation
- **Export Functionality**: Download transactions as CSV file

#### 3. Role-Based Access Control (RBAC)
- **Viewer Role**: Read-only access to all data and visualizations
- **Admin Role**: Full access including add, edit, and delete operations
- **Role Switcher**: Easy toggle between roles in the header (simulated frontend-only)

#### 4. Insights & Analytics
- **Key Metrics**:
  - Average daily spending
  - Savings rate percentage
  - Total transaction count
  - Top spending category
- **Monthly Comparison**: Visual comparison of current vs. previous month
- **Income vs Expenses Trend**: Bar chart showing monthly trends over time
- **Top Spending Categories**: Ranked list with progress bars

#### 5. State Management
- **Context API**: Global state management for transactions, user role, and theme
- **Local Storage Persistence**: All data persists across browser sessions
- **Real-time Updates**: Instant UI updates when data changes

#### 6. UI/UX Features
- **Dark Mode**: Full dark mode support with smooth transitions
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Smooth Animations**: Motion animations for enhanced user experience
- **Toast Notifications**: User feedback for all actions
- **Empty States**: Graceful handling of no-data scenarios
- **Loading States**: Smooth transitions between states

## 🛠 Tech Stack

- **Frontend Framework**: React 18.3.1
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Routing**: React Router v7
- **Charts**: Recharts
- **Animations**: Motion (formerly Framer Motion)
- **Icons**: Lucide React
- **UI Components**: Radix UI (Shadcn components)
- **Build Tool**: Vite
- **State Management**: React Context API
- **Data Persistence**: Browser Local Storage

## 📁 Project Structure

```
src/app/
├── components/
│   ├── ui/              # Reusable UI components (Shadcn)
│   ├── Layout.tsx       # Main layout with navigation
│   ├── SummaryCard.tsx  # Dashboard summary cards
│   ├── BalanceChart.tsx # Balance trend visualization
│   ├── SpendingChart.tsx # Category spending visualization
│   └── TransactionModal.tsx # Add/Edit transaction form
├── pages/
│   ├── Dashboard.tsx    # Main dashboard page
│   ├── Transactions.tsx # Transactions management page
│   └── Insights.tsx     # Financial insights page
├── context/
│   └── AppContext.tsx   # Global state management
├── data/
│   └── mockData.ts      # Sample transaction data
├── types/
│   └── index.ts         # TypeScript type definitions
├── routes.tsx           # Route configuration
└── App.tsx              # Root application component
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd finance-dashboard
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

## 💡 Usage Guide

### Switching Roles
Use the role selector in the top-right header to switch between:
- **Viewer**: Browse and view all data (no editing capabilities)
- **Admin**: Full access to add, edit, and delete transactions

### Adding a Transaction (Admin only)
1. Click the "Add Transaction" button in the header or on the Transactions page
2. Fill in the transaction details:
   - Type (Income/Expense)
   - Category
   - Amount
   - Date
   - Description
3. Click "Add" to save

### Filtering Transactions
1. Navigate to the Transactions page
2. Use the search bar to find specific transactions
3. Apply filters:
   - Filter by type (Income/Expense/All)
   - Filter by category
   - Sort by date or amount
   - Toggle sort order (ascending/descending)

### Exporting Data
Click the "Export" button on the Transactions page to download your transactions as a CSV file.

### Dark Mode
Toggle dark mode using the moon/sun icon in the header.

## 🎨 Design Decisions

### State Management
- **Context API**: Chosen for simplicity and built-in React support
- **Local Storage**: Ensures data persistence without backend dependency
- **Optimistic Updates**: Immediate UI feedback for better UX

### Component Architecture
- **Separation of Concerns**: Pages, components, and business logic are clearly separated
- **Reusable Components**: UI components are modular and reusable
- **Type Safety**: Full TypeScript implementation for better code quality

### Responsive Design
- **Mobile-First Approach**: Optimized for mobile devices with progressive enhancement
- **Breakpoints**: Uses Tailwind's responsive utilities (sm, md, lg)
- **Touch-Friendly**: Larger touch targets for mobile users

### Data Visualization
- **Recharts**: Professional-looking charts with good mobile support
- **Color Coding**: Consistent color scheme (green for income, red for expenses)
- **Accessibility**: Charts include proper labels and tooltips

## 🔐 Security Considerations

This is a **frontend-only demonstration** application. In a production environment, you should:
- Implement proper backend authentication
- Store data securely on the server
- Validate all user inputs server-side
- Use HTTPS for all communications
- Implement proper role-based access control on the backend

## 📊 Sample Data

The application comes pre-loaded with sample transaction data covering:
- 24 transactions spanning 4 months
- Multiple income categories (Salary, Freelance, Investment)
- Various expense categories (Food, Shopping, Transportation, etc.)
- Realistic amounts and descriptions

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🐛 Known Limitations

- **Frontend-Only RBAC**: Role switching is simulated on the frontend only
- **No Backend**: All data is stored in browser local storage
- **Single User**: No multi-user support or authentication
- **Data Loss**: Clearing browser data will reset all transactions

## 🚧 Future Enhancements

Potential improvements for a production version:
- Backend API integration
- User authentication and authorization
- Multi-currency support
- Budget tracking and alerts
- Recurring transactions
- Receipt uploads and attachments
- Advanced reporting and PDF export
- Mobile app (React Native)
- Data encryption
- Cloud sync across devices

## 🤝 Contributing

This is an evaluation project. For questions or feedback, please contact the project maintainer.

## 📝 License

This project is created for evaluation purposes.

## 👨‍💻 Development Notes

### Code Quality
- **TypeScript**: Full type safety throughout the application
- **ESLint**: Code linting for consistent code style
- **Component Structure**: Clean, maintainable component architecture
- **Comments**: Key logic is documented with inline comments

### Performance
- **Lazy Loading**: Routes are loaded on demand
- **Memoization**: Expensive calculations are memoized with useMemo
- **Optimized Renders**: Components are optimized to minimize re-renders
- **Efficient Filtering**: Client-side filtering is performant even with many transactions

### Testing Approach
For production, recommended testing strategy:
- Unit tests for utility functions and hooks
- Component tests with React Testing Library
- E2E tests with Playwright or Cypress
- Accessibility tests with axe-core

---

**Built with ❤️ using React + TypeScript + Tailwind CSS**
#   F i n a n c i a l D a s h b o a r d  
 