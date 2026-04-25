
import { useImmer } from "use-immer";
import { useState } from "react";

export default function UserProfileWithImmer() {
  const [userProfile, updateUserProfile] = useImmer({
    name: "John Doe",
    email: "john@example.com",
    contactDetails: {
      phone: "123-456-7890",
      address: "123 Main St",
    },
    preferences: {
      newsletter: true,
      notifications: true,
    },
  });

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const updateName = () => {
    updateUserProfile((draft) => {
      draft.name = name;
    });
  };

  const updateContactDetails = (phone, address) => {
    updateUserProfile((draft) => {
      draft.contactDetails.phone = phone;
      draft.contactDetails.address = address;
    });
  };

  const toggleNewsletterSubscription = () => {
    updateUserProfile((draft) => {
      draft.preferences.newsletter = !draft.preferences.newsletter;
    });
  };

  return (
    <div>
      <h1>User Profile (useImmer)</h1>

      <h3>Update Name</h3>
      <input
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={updateName}>Update Name</button>

      <h3>Update Contact Details</h3>
      <input
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <input
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <button onClick={() => updateContactDetails(phone, address)}>
        Update Contact
      </button>

      <h3>Preferences</h3>
      <button onClick={toggleNewsletterSubscription}>
        Toggle Newsletter
      </button>
      

      <h3>Current Profile</h3>
      <pre>{JSON.stringify(userProfile, null, 2)}</pre>
    </div>
  );
}