import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AppProvider, useApp } from './AppContext';

function ContextProbe() {
  const { darkMode, toggleDarkMode } = useApp();

  return (
    <div>
      <span data-testid="dark-mode-state">{String(darkMode)}</span>
      <button type="button" onClick={toggleDarkMode}>
        Toggle
      </button>
    </div>
  );
}

describe('AppContext', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('enforces dark mode and applies dark class', async () => {
    render(
      <AppProvider>
        <ContextProbe />
      </AppProvider>
    );

    expect(screen.getByTestId('dark-mode-state')).toHaveTextContent('true');

    await waitFor(() => {
      expect(document.documentElement).toHaveClass('dark');
    });
  });

  it('keeps dark mode enabled when toggle is clicked', async () => {
    const user = userEvent.setup();

    render(
      <AppProvider>
        <ContextProbe />
      </AppProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Toggle' }));

    expect(screen.getByTestId('dark-mode-state')).toHaveTextContent('true');

    const rawState = localStorage.getItem('finance-dashboard-state');
    expect(rawState).toBeTruthy();

    const parsed = JSON.parse(rawState as string) as { darkMode: boolean };
    expect(parsed.darkMode).toBe(true);
  });
});
