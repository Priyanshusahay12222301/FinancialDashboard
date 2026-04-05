import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { AppProvider } from '../context/AppContext';
import { Layout } from './Layout';

function renderLayout(initialPath = '/') {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        Component: Layout,
        children: [
          {
            index: true,
            Component: () => <div>Dashboard Content</div>,
          },
          {
            path: 'insights',
            Component: () => <div>Insights Content</div>,
          },
        ],
      },
    ],
    { initialEntries: [initialPath] }
  );

  return render(
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  );
}

describe('Layout', () => {
  it('does not render a light/dark mode toggle control', () => {
    renderLayout();

    expect(screen.queryByText(/light mode/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/dark mode/i)).not.toBeInTheDocument();
  });

  it('renders navigation links and outlet content', () => {
    renderLayout('/insights');

    expect(screen.getAllByRole('link', { name: /dashboard/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: /transactions/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: /insights/i }).length).toBeGreaterThan(0);
    expect(screen.getByText('Insights Content')).toBeInTheDocument();
  });
});
