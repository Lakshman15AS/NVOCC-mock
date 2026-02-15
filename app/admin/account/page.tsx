"use client";

import { AccountSettings } from "@/components/voltuswave/account-settings";

const adminDefaultUser = {
  name: "Priya Sharma",
  email: "priya@voltuswave.com",
  phone: "9876500001",
  company: "Voltuswave",
  address: "Mumbai, India",
};

export default function AdminAccountPage() {
  return (
    <div className="max-w-6xl">
      <AccountSettings defaultUser={adminDefaultUser} />
    </div>
  );
}
