import React from "react";
import "./Blog.css";

export default function Blog() {
  return (
    <div className="container">
      <h1>GRIH UTPAAD - Digital Web Platform for Female Householders</h1>

      <h2>Problem Statement</h2>
      <p>
        To accelerate women empowerment, the state and central governments are
        running various schemes. In alignment with this initiative, we aim to
        contribute to society with <strong>"Grih Utpaad,"</strong> a digital
        platform dedicated to female householders. This prototype is developed
        as part of the Tech Marathon competition within 24 hours.
      </p>

      <h2>Objectives</h2>
      <ul>
        <li>Help women recognize their talents.</li>
        <li>Encourage them to transform their skills into a business.</li>
        <li>
          Make women self-reliant by providing them a platform to sell their
          products and services.
        </li>
      </ul>

      <h2>Platform Functionalities</h2>
      <p>
        The platform enables female householders to showcase their skills and
        products while allowing consumers to purchase or avail of these
        services. The functionalities are distributed among three end-users:
      </p>

      <h3>1. Web Master</h3>
      <ul>
        <li>Full control over female householders, consumers, products, and services.</li>
        <li>Monitor platform activities.</li>
        <li>Generate a variety of reports.</li>
      </ul>

      <h3>2. Female Householders</h3>
      <ul>
        <li>Register and list products/services with descriptions and pricing.</li>
        <li>Manage order history and fulfillment.</li>
        <li>Track ratings and reviews.</li>
        <li>Generate revenue reports.</li>
      </ul>

      <h3>3. Consumers</h3>
      <ul>
        <li>Browse and search for products/services using filters.</li>
        <li>Purchase products/services and provide ratings and reviews.</li>
        <li>Track order history and manage purchases.</li>
      </ul>

      <h2>Milestones</h2>
      <p>To streamline the development process, the following milestones are defined:</p>

      <h3>Milestone-1</h3>
      <ul>
        <li>Web Master Dashboard: Product/skills management.</li>
        <li>Female Householders Dashboard: Post products/skills/services with details.</li>
        <li>Consumer Dashboard: Buy products/skills/services.</li>
      </ul>

      <h3>Milestone-2</h3>
      <ul>
        <li>Web Master Dashboard: Manage female householders, their products, and consumer data.</li>
        <li>Female Householders Dashboard: Track order history, fulfillment status, and ratings.</li>
        <li>Consumer Dashboard: Track order history, rate, and review purchases.</li>
      </ul>

      <h3>Milestone-3</h3>
      <ul>
        <li>
          <strong>Web Master Dashboard:</strong>
          <ul>
            <li>Generate reports on logins, orders, registered products/services.</li>
            <li>Analyze best sellers, performance over time, ratings, and reviews.</li>
          </ul>
        </li>
        <li>
          <strong>Female Householders Dashboard:</strong>
          <ul>
            <li>Generate reports on orders placed, fulfilled/unfulfilled orders, revenue tracking.</li>
          </ul>
        </li>
        <li>
          <strong>Consumer Dashboard:</strong>
          <ul>
            <li>Generate reports on buying history with various filters.</li>
          </ul>
        </li>
      </ul>

      <h2>Conclusion</h2>
      <p>
        <strong>"Grih Utpaad"</strong> is a significant step towards empowering
        women by transforming their household skills into sustainable
        businesses. By implementing this digital marketplace, we aim to create
        a self-reliant community of female entrepreneurs while providing
        consumers access to authentic, home-made products and services.
      </p>
    </div>
  );
}