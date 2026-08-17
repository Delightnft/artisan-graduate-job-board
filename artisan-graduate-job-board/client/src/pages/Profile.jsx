import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const Profile = () => {
  const { updateUser, token } = useAuth();

  const [user, setUser] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [profilePicture, setProfilePicture] =
    useState(null);

  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [changingPassword, setChangingPassword] =
    useState(false);

  const [currentPassword, setCurrentPassword] =
    useState("");
  const [newPassword, setNewPassword] =
    useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // ========================================
  // PROFILE IMAGE URL
  // ========================================

  const getProfilePictureUrl = (profilePicture) => {
    if (!profilePicture) {
      return "";
    }

    if (profilePicture.startsWith("http")) {
      return profilePicture;
    }

    return `http://localhost:3000${profilePicture}`;
  };

  // ========================================
  // LOAD PROFILE
  // ========================================

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const profile = response.data.user;

        setUser(profile);
        setName(profile.name || "");
        setEmail(profile.email || "");

        if (profile.profile_picture) {
          const imageUrl = getProfilePictureUrl(
            profile.profile_picture
          );

          setPreview(
            `${imageUrl}?t=${Date.now()}`
          );
        } else {
          setPreview("");
        }
      } catch (error) {
        console.error(
          "Profile loading error:",
          error
        );

        setError(
          error.response?.data?.message ||
            "Failed to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchProfile();
    }
  }, [token]);

  // ========================================
  // SELECT PROFILE PICTURE
  // ========================================

  const handlePictureChange = (e) => {
    const file = e.target.files[0];

    if (!file) {
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(
        "Please select a JPG, JPEG, PNG or WEBP image."
      );

      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError(
        "Profile picture must be 2MB or less."
      );

      e.target.value = "";
      return;
    }

    setError("");
    setMessage("");

    setProfilePicture(file);

    setPreview(
      URL.createObjectURL(file)
    );
  };

  // ========================================
  // UPLOAD PROFILE PICTURE
  // ========================================

  const handleUploadPicture = async () => {
    if (!profilePicture) {
      setError(
        "Please select a profile picture first."
      );
      return;
    }

    try {
      setUploading(true);
      setError("");
      setMessage("");

      const formData = new FormData();

      formData.append(
        "profile_picture",
        profilePicture
      );

      const response = await api.post(
        "/profile/picture",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedUser = response.data.user;

      setUser(updatedUser);

      if (updatedUser.profile_picture) {
        const imageUrl = getProfilePictureUrl(
          updatedUser.profile_picture
        );

        setPreview(
          `${imageUrl}?t=${Date.now()}`
        );
      }

      setProfilePicture(null);

      updateUser(updatedUser);

      setMessage(
        response.data.message ||
          "Profile picture updated successfully."
      );
    } catch (error) {
      console.error(
        "Profile picture upload error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to upload profile picture."
      );
    } finally {
      setUploading(false);
    }
  };

  // ========================================
  // UPDATE PROFILE
  // ========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await api.put(
        "/profile",
        {
          name,
          email,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedUser = response.data.user;

      setUser(updatedUser);

      updateUser(updatedUser);

      if (updatedUser.profile_picture) {
        const imageUrl = getProfilePictureUrl(
          updatedUser.profile_picture
        );

        setPreview(
          `${imageUrl}?t=${Date.now()}`
        );
      }

      setMessage(
        response.data.message ||
          "Profile updated successfully."
      );
    } catch (error) {
      console.error(
        "Profile update error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // ========================================
  // CHANGE PASSWORD
  // ========================================

  const handleChangePassword = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (
      !currentPassword ||
      !newPassword ||
      !confirmPassword
    ) {
      setError(
        "Please fill in all password fields."
      );
      return;
    }

    if (newPassword.length < 6) {
      setError(
        "New password must be at least 6 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setError(
        "New password and confirmation password do not match."
      );
      return;
    }

    try {
      setChangingPassword(true);

      const response = await api.put(
        "/profile/password",
        {
          currentPassword,
          newPassword,
          confirmPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(
        response.data.message ||
          "Password changed successfully."
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error(
        "Change password error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to change password."
      );
    } finally {
      setChangingPassword(false);
    }
  };

  // ========================================
  // LOADING
  // ========================================

  if (loading) {
    return (
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <p style={{ color: "#6b7280" }}>
          Loading profile...
        </p>
      </div>
    );
  }

  // ========================================
  // PAGE
  // ========================================

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "45px 20px",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: "14px",
          padding: "35px",
          boxShadow:
            "0 6px 20px rgba(15, 23, 42, 0.06)",
        }}
      >
        {/* HEADER */}

        <div
          style={{
            textAlign: "center",
            marginBottom: "35px",
          }}
        >
          <h1
            style={{
              margin: "0 0 8px",
              fontSize: "30px",
              color: "#111827",
            }}
          >
            My Profile
          </h1>

          <p
            style={{
              margin: 0,
              color: "#6b7280",
            }}
          >
            Manage your account information.
          </p>
        </div>

        {/* PROFILE PICTURE */}

        <div
          style={{
            textAlign: "center",
            marginBottom: "35px",
          }}
        >
          {preview ? (
            <img
              src={preview}
              alt="Profile"
              onError={() => {
                setPreview("");
              }}
              style={{
                width: "130px",
                height: "130px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "4px solid #eff6ff",
              }}
            />
          ) : (
            <div
              style={{
                width: "130px",
                height: "130px",
                margin: "0 auto",
                borderRadius: "50%",
                background: "#eff6ff",
                color: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "45px",
                fontWeight: "700",
              }}
            >
              {name
                ? name.charAt(0).toUpperCase()
                : "U"}
            </div>
          )}

          <div style={{ marginTop: "18px" }}>
            <label
              htmlFor="profile_picture"
              style={{
                display: "inline-block",
                padding: "10px 16px",
                background: "#eff6ff",
                color: "#1d4ed8",
                borderRadius: "7px",
                fontWeight: "600",
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              Choose Profile Picture
            </label>

            <input
              id="profile_picture"
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              onChange={handlePictureChange}
              style={{
                display: "none",
              }}
            />
          </div>

          {profilePicture && (
            <button
              type="button"
              onClick={handleUploadPicture}
              disabled={uploading}
              style={{
                marginTop: "12px",
                padding: "10px 18px",
                background: uploading
                  ? "#93c5fd"
                  : "#2563eb",
                color: "#ffffff",
                border: "none",
                borderRadius: "7px",
                fontWeight: "600",
                cursor: uploading
                  ? "not-allowed"
                  : "pointer",
              }}
            >
              {uploading
                ? "Uploading..."
                : "Upload Picture"}
            </button>
          )}

          <p
            style={{
              marginTop: "10px",
              fontSize: "13px",
              color: "#9ca3af",
            }}
          >
            JPG, JPEG, PNG or WEBP. Maximum 2MB.
          </p>
        </div>

        {/* MESSAGES */}

        {message && (
          <div
            style={{
              marginBottom: "20px",
              padding: "13px 15px",
              background: "#dcfce7",
              color: "#166534",
              borderRadius: "8px",
            }}
          >
            {message}
          </div>
        )}

        {error && (
          <div
            style={{
              marginBottom: "20px",
              padding: "13px 15px",
              background: "#fef2f2",
              color: "#b91c1c",
              border: "1px solid #fecaca",
              borderRadius: "8px",
            }}
          >
            {error}
          </div>
        )}

        {/* PROFILE INFORMATION */}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "20px" }}>
            <label
              htmlFor="name"
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#374151",
              }}
            >
              Full Name
            </label>

            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              htmlFor="email"
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#374151",
              }}
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "25px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#374151",
              }}
            >
              Account Type
            </label>

            <input
              type="text"
              value={
                user?.role === "employer"
                  ? "Employer"
                  : "Job Seeker"
              }
              disabled
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                background: "#f9fafb",
                color: "#6b7280",
                boxSizing: "border-box",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            style={{
              width: "100%",
              padding: "13px",
              background: saving
                ? "#93c5fd"
                : "#2563eb",
              color: "#ffffff",
              border: "none",
              borderRadius: "8px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: saving
                ? "not-allowed"
                : "pointer",
            }}
          >
            {saving
              ? "Saving Changes..."
              : "Save Changes"}
          </button>
        </form>

        {/* CHANGE PASSWORD */}

        <div
          style={{
            marginTop: "40px",
            paddingTop: "35px",
            borderTop: "1px solid #e5e7eb",
          }}
        >
          <h2
            style={{
              margin: "0 0 8px",
              fontSize: "22px",
              color: "#111827",
            }}
          >
            Change Password
          </h2>

          <p
            style={{
              marginTop: 0,
              marginBottom: "25px",
              color: "#6b7280",
              fontSize: "14px",
            }}
          >
            Update your account password securely.
          </p>

          <form onSubmit={handleChangePassword}>
            {/* CURRENT PASSWORD */}

            <div style={{ marginBottom: "20px" }}>
              <label
                htmlFor="currentPassword"
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                  color: "#374151",
                }}
              >
                Current Password
              </label>

              <input
                id="currentPassword"
                type="password"
                value={currentPassword}
                onChange={(e) =>
                  setCurrentPassword(e.target.value)
                }
                placeholder="Enter your current password"
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* NEW PASSWORD */}

            <div style={{ marginBottom: "20px" }}>
              <label
                htmlFor="newPassword"
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                  color: "#374151",
                }}
              >
                New Password
              </label>

              <input
                id="newPassword"
                type="password"
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(e.target.value)
                }
                placeholder="Enter your new password"
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  boxSizing: "border-box",
                }}
              />

              <p
                style={{
                  marginTop: "7px",
                  marginBottom: 0,
                  fontSize: "13px",
                  color: "#9ca3af",
                }}
              >
                Password must be at least 6 characters.
              </p>
            </div>

            {/* CONFIRM PASSWORD */}

            <div style={{ marginBottom: "25px" }}>
              <label
                htmlFor="confirmPassword"
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                  color: "#374151",
                }}
              >
                Confirm New Password
              </label>

              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                placeholder="Confirm your new password"
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* CHANGE PASSWORD BUTTON */}

            <button
              type="submit"
              disabled={changingPassword}
              style={{
                width: "100%",
                padding: "13px",
                background: changingPassword
                  ? "#9ca3af"
                  : "#111827",
                color: "#ffffff",
                border: "none",
                borderRadius: "8px",
                fontSize: "15px",
                fontWeight: "600",
                cursor: changingPassword
                  ? "not-allowed"
                  : "pointer",
              }}
            >
              {changingPassword
                ? "Changing Password..."
                : "Change Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;