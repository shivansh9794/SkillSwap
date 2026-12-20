// import { useEffect, useState } from "react";
// import api from "../api/axios";
// import { Link } from "react-router-dom";

// export default function DiscoverPage() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [sendingId, setSendingId] = useState(null);

//   useEffect(() => {
//     loadUsers();
//   }, []);

//   const loadUsers = async () => {
//     try {
//       const { data } = await api.get("/users");

//       const filteredUsers = data.users.filter(
//         (user) =>
//           user.fullName &&
//           user.fullName.trim() !== "" &&
//           user.skillsOffered?.length > 0
//       );

//       setUsers(filteredUsers);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const sendRequest = async (user) => {
//     try {
//       setSendingId(user._id);

//       await api.post("/requests", {
//         receiverId: user._id,
//         skill:
//           user.skillsOffered?.[0] ||
//           "General Skill",
//         message:
//           "I would like to learn from you.",
//       });

//       alert("Request sent successfully");
//     } catch (error) {
//       alert(
//         error.response?.data?.message ||
//           "Unable to send request"
//       );
//     } finally {
//       setSendingId(null);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="text-center">
//         Loading users...
//       </div>
//     );
//   }

//   return (
//     <div>
//       <h1 className="mb-6 text-3xl font-black">
//         Discover Skills
//       </h1>

//       <div className="grid gap-4">
//         {users.map((user) => (
//           <div
//             key={user._id}
//             className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft"
//           >
//             <div className="flex items-center gap-4">
//               {user.profilePic ? (
//                 <img
//                   src={user.profilePic}
//                   alt={user.fullName}
//                   className="h-16 w-16 rounded-full object-cover"
//                 />
//               ) : (
//                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-coral text-white font-bold">
//                   {user.fullName?.charAt(0)}
//                 </div>
//               )}

//               <div>
//                 <h2 className="text-xl font-bold">
//                   {user.fullName}
//                 </h2>

//                 <p className="text-sm text-gray-500">
//                   {user.college ||
//                     "No college added"}
//                 </p>

//                 <p className="text-sm font-semibold text-yellow-500">
//                   ⭐ {user.rating || 0}
//                   {" "}
//                   (
//                   {user.reviewsCount || 0}
//                   {" "}
//                   Reviews)
//                 </p>
//               </div>
//             </div>

//             <div className="mt-4">
//               <h3 className="font-semibold">
//                 Skills Offered
//               </h3>

//               <div className="mt-2 flex flex-wrap gap-2">
//                 {user.skillsOffered?.length ? (
//                   user.skillsOffered.map(
//                     (skill) => (
//                       <span
//                         key={skill}
//                         className="rounded-full bg-mint px-3 py-1 text-sm"
//                       >
//                         {skill}
//                       </span>
//                     )
//                   )
//                 ) : (
//                   <span>
//                     No skills added
//                   </span>
//                 )}
//               </div>
//             </div>

//             <div className="mt-5 flex gap-3">
//               <button
//                 onClick={() =>
//                   sendRequest(user)
//                 }
//                 disabled={
//                   sendingId === user._id
//                 }
//                 className="rounded-xl bg-coral px-4 py-2 font-semibold text-white disabled:opacity-50"
//               >
//                 {sendingId === user._id
//                   ? "Sending..."
//                   : "Request Skill"}
//               </button>

//               <Link
//                 to={`/reviews/${user._id}`}
//                 className="rounded-xl bg-yellow-500 px-4 py-2 font-semibold text-white"
//               >
//                 ⭐ Reviews
//               </Link>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function DiscoverPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sendingId, setSendingId] = useState(null);

  // Modal states
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState("");
  const [message, setMessage] = useState(
    "I would like to learn from you."
  );

  useEffect(() => {
    loadUsers();
  }, []);

  // Load all users
  const loadUsers = async () => {
    try {
      const { data } = await api.get("/users");

      const filteredUsers = data.users.filter(
        (user) =>
          user.fullName &&
          user.fullName.trim() !== "" &&
          user.skillsOffered?.length > 0
      );

      setUsers(filteredUsers);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Open request modal
  const openRequestModal = (user) => {
    setSelectedUser(user);
    setSelectedSkill(user.skillsOffered[0] || "");
    setMessage("I would like to learn from you.");
  };

  // Close request modal
  const closeRequestModal = () => {
    if (sendingId) return;

    setSelectedUser(null);
    setSelectedSkill("");
    setMessage("I would like to learn from you.");
  };

  // Send skill request
  const sendRequest = async () => {
    if (!selectedUser || !selectedSkill) {
      alert("Please select a skill");
      return;
    }

    try {
      setSendingId(selectedUser._id);

      await api.post("/requests", {
        receiverId: selectedUser._id,
        skill: selectedSkill,
        message: message.trim(),
      });

      alert("Request sent successfully!");

      setSelectedUser(null);
      setSelectedSkill("");
      setMessage("I would like to learn from you.");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Unable to send request"
      );
    } finally {
      setSendingId(null);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-10">
        Loading users...
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-black">
        Discover Skills
      </h1>

      {/* Users List */}
      <div className="grid gap-4">
        {users.length > 0 ? (
          users.map((user) => (
            <div
              key={user._id}
              className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft"
            >
              {/* User Details */}
              <div className="flex items-center gap-4">
                {user.profilePic ? (
                  <img
                    src={user.profilePic}
                    alt={user.fullName}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-coral text-white font-bold">
                    {user.fullName?.charAt(0)}
                  </div>
                )}

                <div>
                  <h2 className="text-xl font-bold">
                    {user.fullName}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {user.college || "No college added"}
                  </p>

                  <p className="text-sm font-semibold text-yellow-500">
                    ⭐ {user.rating || 0} (
                    {user.reviewsCount || 0} Reviews)
                  </p>
                </div>
              </div>

              {/* Skills Offered */}
              <div className="mt-4">
                <h3 className="font-semibold">
                  Skills Offered
                </h3>

                <div className="mt-2 flex flex-wrap gap-2">
                  {user.skillsOffered.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-mint px-3 py-1 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => openRequestModal(user)}
                  className="rounded-xl bg-coral px-4 py-2 font-semibold text-white hover:opacity-90"
                >
                  Request Skill
                </button>

                <Link
                  to={`/reviews/${user._id}`}
                  className="rounded-xl bg-yellow-500 px-4 py-2 font-semibold text-white hover:opacity-90"
                >
                  ⭐ Reviews
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="py-10 text-center text-gray-500">
            No users found.
          </p>
        )}
      </div>

      {/* Request Skill Modal */}
      {selectedUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={closeRequestModal}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-2 text-2xl font-bold">
              Request a Skill
            </h2>

            <p className="mb-5 text-sm text-gray-500">
              Choose which skill you want to learn from{" "}
              <span className="font-semibold text-black">
                {selectedUser.fullName}
              </span>.
            </p>

            {/* Select Skill */}
            <label className="mb-2 block font-semibold">
              Select Skill
            </label>

            <select
              value={selectedSkill}
              onChange={(e) =>
                setSelectedSkill(e.target.value)
              }
              className="mb-5 w-full rounded-xl border border-gray-300 bg-white p-3 outline-none focus:border-coral"
            >
              {selectedUser.skillsOffered.map((skill) => (
                <option key={skill} value={skill}>
                  {skill}
                </option>
              ))}
            </select>

            {/* Message */}
            <label className="mb-2 block font-semibold">
              Your Message
            </label>

            <textarea
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              rows="3"
              placeholder="Write a message..."
              className="mb-5 w-full resize-none rounded-xl border border-gray-300 p-3 outline-none focus:border-coral"
            />

            {/* Modal Buttons */}
            <div className="flex gap-3">
              <button
                onClick={sendRequest}
                disabled={
                  sendingId === selectedUser._id ||
                  !selectedSkill
                }
                className="flex-1 rounded-xl bg-coral px-4 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                {sendingId === selectedUser._id
                  ? "Sending..."
                  : "Send Request"}
              </button>

              <button
                onClick={closeRequestModal}
                disabled={sendingId === selectedUser._id}
                className="flex-1 rounded-xl bg-gray-200 px-4 py-3 font-semibold text-gray-800 disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
