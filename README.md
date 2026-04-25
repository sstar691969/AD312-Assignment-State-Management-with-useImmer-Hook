# AD312-Assignment-State-Management-with-useImmer-Hook


useImmer project nested objects:
useImmer is another option to use rather than using spread nested objects which can be
deeply nested and unclear.


William Anderson

Creating useImmer immutability with draft:

State Logic: Initialize the userProfile state using useImmer. This state should include the following nested structure:

name: String.
email: String.
contactDetails: An object containing phone and address.
preferences: An object containing newsletter (boolean) and notifications (boolean).
3. Implementing State Updates
Create functions to update various aspects of the user profile. Use the draft state provided by useImmer to perform direct-style mutations:

updateContactDetails: Create a function to change the phone number and address.

toggleNewsletterSubscription: Create a function to switch the newsletter preference between true and false.
