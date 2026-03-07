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
        type: String,
        default: "https://imgv3.fotor.com/images/gallery/cartoon-character-generated-by-Fotor-ai-art-creator.jpg",
        set:(v)=>v===""?"https://imgv3.fotor.com/images/gallery/cartoon-character-generated-by-Fotor-ai-art-creator.jpg":v, 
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