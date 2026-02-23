const Membership = require('../Modals/membership');



exports.addMembership = async (req, res) => {
    try {
        const { months, price } = req.body;
        const memberShip = await Membership.findOne({ gym: req.gym._id, months });
        if (memberShip) {
            return res.status(409).json({ error: "Membership already exists for this duration" });
        } else {
            const newMembership = new Membership({ price, months, gym: req.gym._id });
            await newMembership.save();
            res.status(201).json({ message: "Membership added successfully", membership: newMembership });
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        })
    }
}


exports.getmembership = async (req, res) => {
    try {
        const loggedInId = req.gym._id;
        const memberships = await Membership.find({ gym: loggedInId });
        res.status(200).json({
            message: "Memberships fetched successfully",
            memberships
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        })
    }
}