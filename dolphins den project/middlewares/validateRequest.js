const Joi = require('joi');


/**
* validateRequest(schema) -> middleware
* schema should be a Joi schema for body
*/
module.exports = (schema) => (req, res, next) => {
const { error, value } = schema.validate(req.body);
if (error) return res.status(400).json({ success: false, message: error.details[0].message });
req.body = value;
next();
};