export function Experience() {
    return (
        <section className="projects">
            <h2>⚙ Experience</h2>

            <div className="project">
                <h3>Task Manager</h3>
                <p>
                    A full-stack web application that allows users to create,
                    assign, and track tasks in real time with authentication and
                    role-based permissions.
                </p>
                <ul>
                    <li>
                        <strong>Authentication & Roles:</strong> Secure login
                        system with role-based access.
                    </li>
                    <li>
                        <strong>Task Management:</strong> Create, assign,
                        update, and track tasks.
                    </li>
                    <li>
                        <strong>Real-time Updates:</strong> WebSocket
                        integration for live notifications.
                    </li>
                </ul>
            </div>

            <div className="project">
                <h3>Personal Finance Dashboard</h3>
                <p>
                    A data-driven dashboard that helps users manage their
                    finances with income/expense tracking and interactive
                    charts.
                </p>
                <ul>
                    <li>
                        <strong>Expense Tracking:</strong> Categorize income and
                        expenses with filters.
                    </li>
                    <li>
                        <strong>Data Visualization:</strong> Interactive charts
                        for spending analysis.
                    </li>
                    <li>
                        <strong>Report Export:</strong> Generate downloadable
                        reports in CSV/PDF.
                    </li>
                </ul>
            </div>

            <div className="project">
                <h3>E-Commerce Store</h3>
                <p>
                    A modern e-commerce platform with product browsing, shopping
                    cart, and secure checkout.
                </p>
                <ul>
                    <li>
                        <strong>Product Management:</strong> Search, filter, and
                        manage product listings.
                    </li>
                    <li>
                        <strong>Shopping Cart:</strong> Add to cart, update
                        quantities, and checkout easily.
                    </li>
                    <li>
                        <strong>Secure Payments:</strong> Integrated
                        Stripe/PayPal API.
                    </li>
                </ul>
            </div>
        </section>
    );
}
