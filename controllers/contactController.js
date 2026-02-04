// Contact Controller
exports.submitContact = (req, res) => {
    const { topic, name, tel, email, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Please provide name, email, and message' });
    }

    // In a real app, you would save to DB or send an email here.
    // For now, we'll log it and return success.
    console.log('New Contact Submission:', { topic, name, tel, email, message, date: new Date() });

    res.json({ success: true, message: 'Message sent successfully' });
};
