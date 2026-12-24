import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '@/App';

describe('Mahalaxmi Sweets showcase app', () => {
  it('renders Mahalaxmi Sweets branding, gift box reveal, and enquiry form without previous brand or e-commerce controls', () => {
    render(<App />);
    expect(screen.getAllByText(/Mahalaxmi/i).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('heading', { level: 1, name: /Sweetness, Beautifully Crafted/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/The Art of Sweetness/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Let’s Make Your Celebrations Sweeter/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Send Enquiry/i })).toBeInTheDocument();

    // Ensure previous brand & location details are completely gone
    expect(screen.queryByText(/Murlidhar/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Murildhar/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Borivali/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/83691/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/murlidharcustomercare/i)).not.toBeInTheDocument();

    // Ensure no e-commerce UI exists
    expect(screen.queryByText(/Add to Cart/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Buy Now/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Checkout/i)).not.toBeInTheDocument();
  });
});
