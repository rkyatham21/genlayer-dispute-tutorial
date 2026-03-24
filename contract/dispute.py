from genlayer import gl_contract

class DisputeContract(gl_contract):

    def __init__(self):
        # Store all disputes
        self.disputes = {}

    def create_dispute(self, dispute_id, claim_a, claim_b):
        """
        Create a new dispute between two parties
        """
        if dispute_id in self.disputes:
            return "Dispute already exists"

        self.disputes[dispute_id] = {
            "claim_a": claim_a,
            "claim_b": claim_b,
            "resolved": False,
            "winner": None
        }

        return "Dispute created successfully"

    def resolve_dispute(self, dispute_id):
        """
        Resolve dispute using subjective logic (GenLayer magic)
        """
        dispute = self.disputes.get(dispute_id)

        if not dispute:
            return "Dispute not found"

        if dispute["resolved"]:
            return f"Already resolved. Winner: {dispute['winner']}"

        claim_a = dispute["claim_a"]
        claim_b = dispute["claim_b"]

        # 👇 Subjective evaluation (can differ across nodes)
        winner = self.evaluate_claims(claim_a, claim_b)

        dispute["resolved"] = True
        dispute["winner"] = winner

        return f"Winner is: {winner}"

    def evaluate_claims(self, claim_a, claim_b):
        """
        This is where GenLayer shines:
        You can use NON-deterministic / AI logic here
        """

        # Simple demo logic:
        # Longer argument = stronger claim (just for demo)

        if len(claim_a.strip()) > len(claim_b.strip()):
            return "Party A"
        elif len(claim_b.strip()) > len(claim_a.strip()):
            return "Party B"
        else:
            return "Draw"

    def get_dispute(self, dispute_id):
        """
        Fetch dispute details
        """
        dispute = self.disputes.get(dispute_id)

        if not dispute:
            return "Dispute not found"

        return dispute

    def list_disputes(self):
        """
        Return all disputes (for debugging / UI)
        """
        return self.disputes