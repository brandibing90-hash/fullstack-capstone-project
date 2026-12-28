router.post('/login', async (req, res) => {
    const db = await connectToDatabase();
    const users = db.collection('users');
    const account = await users.findOne({ email: req.body.email });
    return account ? res.json({ email: account.email }) : res.status(404).end();
});
