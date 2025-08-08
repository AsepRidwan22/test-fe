export async function refreshAccessToken() {
  const refreshToken = localStorage.getItem("refreshToken");

  const res = await fetch("https://dummyjson.com/auth/refresh", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });

  if (!res.ok) throw new Error("Refresh token invalid");

  const data = await res.json();

  // Simpan accessToken baru
  localStorage.setItem("accessToken", data.accessToken);

  return data.accessToken;
}
