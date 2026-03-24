// Make sure genlayer-js is available in your project
// (you may need to install or include it depending on setup)

import { GenLayerClient } from "genlayer-js";

// Initialize client
const client = new GenLayerClient({
  network: "testnet" // change if needed
});

// 🔹 Create Dispute
async function createDispute() {
  try {
    const id = document.getElementById("id").value;
    const claimA = document.getElementById("claimA").value;
    const claimB = document.getElementById("claimB").value;

    if (!id || !claimA || !claimB) {
      alert("Please fill all fields");
      return;
    }

    const response = await client.callContract({
      contract: "DisputeContract",
      method: "create_dispute",
      args: [id, claimA, claimB]
    });

    document.getElementById("result").innerText =
      "✅ " + response;

  } catch (error) {
    console.error(error);
    document.getElementById("result").innerText =
      "❌ Error creating dispute";
  }
}

// 🔹 Resolve Dispute
async function resolveDispute() {
  try {
    const id = document.getElementById("id").value;

    if (!id) {
      alert("Enter dispute ID");
      return;
    }

    const response = await client.callContract({
      contract: "DisputeContract",
      method: "resolve_dispute",
      args: [id]
    });

    document.getElementById("result").innerText =
      "🏆 " + response;

  } catch (error) {
    console.error(error);
    document.getElementById("result").innerText =
      "❌ Error resolving dispute";
  }
}

// 🔹 Get Dispute Details
async function getDispute() {
  try {
    const id = document.getElementById("id").value;

    const response = await client.callContract({
      contract: "DisputeContract",
      method: "get_dispute",
      args: [id]
    });

    document.getElementById("result").innerText =
      JSON.stringify(response, null, 2);

  } catch (error) {
    console.error(error);
    document.getElementById("result").innerText =
      "❌ Error fetching dispute";
  }
}

// 🔹 Attach to window (so buttons work in HTML)
window.createDispute = createDispute;
window.resolveDispute = resolveDispute;
window.getDispute = getDispute;