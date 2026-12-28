const sendLogin = (userEmail, userSecret, bearerVal) =>
  fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'content-type': 'application/json', Authorization: `Bearer ${bearerVal}` },
    body: JSON.stringify({ email: userEmail, password: userSecret }),
  });
