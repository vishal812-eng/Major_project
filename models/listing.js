const mogoose = require('mongoose');
const Schema = mogoose.Schema;
const Review = require('./review');

const listingSchema = new Schema({
    title:{
        type:String,
        required: true
    } ,
    description: String,
    price: Number, 
    image:{
       url: String,
       filename: String 
    },
    location: String,
    country: String,

    reviews:[
        {
            type: Schema.Types.ObjectId,
            ref:'Review'
        }
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref:'User'
    },
    geometry:{
        type: {
            type: String, // Don't do `{ location: { type: String } }`
            enum: ['Point'], // 'location.type' must be 'Point'
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    }
});

listingSchema.post('findOneAndDelete',async (listing) =>{
    if(listing){
    await Review.deleteMany({
        _id:{
            $in: listing.reviews
        }
    });
}
});

const Listing = mogoose.model('Listing', listingSchema);

module.exports = Listing;