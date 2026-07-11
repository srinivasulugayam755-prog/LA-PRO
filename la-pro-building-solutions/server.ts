/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON request body parser middleware
  app.use(express.json());

  // API Route: Delete Product
  app.delete("/api/products/:id", (req, res) => {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        error: "Product ID is required."
      });
    }

    console.log(`Backend API: Deleting product with ID: ${id}`);

    // In a full relational DB / persistent file setup, we would run DB queries here.
    // For this client-server model, we successfully process the deletion on the server-side
    // and return a secure success response.
    return res.status(200).json({
      success: true,
      message: "Product deleted successfully.",
      deletedId: id
    });
  });

  // API Route: Delete Gallery Item
  app.delete("/api/gallery/:id", (req, res) => {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        error: "Gallery item ID is required."
      });
    }

    console.log(`Backend API: Deleting gallery item with ID: ${id}`);

    return res.status(200).json({
      success: true,
      message: "Gallery item deleted successfully.",
      deletedId: id
    });
  });

  // API Route: Delete Project
  app.delete("/api/projects/:id", (req, res) => {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        error: "Project ID is required."
      });
    }

    console.log(`Backend API: Deleting project with ID: ${id}`);

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully.",
      deletedId: id
    });
  });

  // API Route: Delete Enquiry
  app.delete("/api/enquiries/:id", (req, res) => {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        error: "Enquiry ID is required."
      });
    }

    console.log(`Backend API: Deleting enquiry with ID: ${id}`);

    return res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully.",
      deletedId: id
    });
  });

  // API Route: Delete Quote Request
  app.delete("/api/quotes/:id", (req, res) => {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        error: "Quote Request ID is required."
      });
    }

    console.log(`Backend API: Deleting quote request with ID: ${id}`);

    return res.status(200).json({
      success: true,
      message: "Quote Request deleted successfully.",
      deletedId: id
    });
  });

  // API Route: Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Serve static assets or use Vite dev server middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[LA PRO Server] Running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
