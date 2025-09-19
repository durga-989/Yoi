require('dotenv').config();
const mongoose = require('mongoose');
const DomainItem = require('./src/models/DomainItem');

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/justdial_clone';


const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000';

const imagePath = (fileName) => `${BACKEND_URL}/images/${fileName}`;

const restaurantSeed = [
  {
    domain: 'restaurants',
    name: 'Spice Junction',
    image: imagePath('spice.jpg'),
    location: 'MG Road, City Center',
    rating: 4.3,
    opening: '10:00',
    closing: '23:00',
    phone: '+91-987650001',
    menu: [
      { id: 'm1', name: 'Butter Chicken', price: 220, desc: 'Creamy tomato gravy' },
      { id: 'm2', name: 'Paneer Tikka', price: 180, desc: 'Grilled cottage cheese' }
    ],
  },
  {
    domain: 'restaurants',
    name: 'Green Leaf Cafe',
    image: imagePath('green_leaf.jpg'),
    location: 'Lake View Road',
    rating: 4.1,
    opening: '08:00',
    closing: '22:00',
    phone: '+91-987650002',
    menu: [{ id:'m3', name:'Veg Sandwich', price:120, desc:'Fresh veggies'}]
  },
  {
    domain: 'restaurants',
    name: 'Urban Grill',
    image: imagePath('urban_grill.jpg'),
    location: 'High Street',
    rating: 4.5,
    opening: '11:00',
    closing: '00:00',
    phone: '+91-987650003',
    menu: [{ id:'m4',name:'Grilled Chicken', price:300, desc:'special marination'}]
  },
  { domain:'restaurants', name:'Curry House', image:imagePath('curry_house.jpg'), location:'Sector 7', rating:4.0, opening:'10:30', closing:'22:30', phone:'+91-987650004', menu:[{id:'m5',name:'Rogan Josh',price:240}]},
  { domain:'restaurants', name:'Noodle Express', image:imagePath('noodle_express.jpg'), location:'Old Town', rating:3.9, opening:'09:00', closing:'21:00', phone:'+91-987650005', menu:[{id:'m6',name:'Chicken Noodles',price:150}]},
  { domain:'restaurants', name:'Pizza Plaza', image:imagePath('pizza_plaza.jpg'), location:'Mall Road', rating:4.2, opening:'11:00', closing:'23:30', phone:'+91-987650006', menu:[{id:'m7',name:'Margherita',price:200}]},
  { domain:'restaurants', name:'Sushi Corner', image:imagePath('sushi_corner.jpg'), location:'Riverside', rating:4.6, opening:'12:00', closing:'22:00', phone:'+91-987650007', menu:[{id:'m8',name:'Salmon Roll',price:350}]},
  { domain:'restaurants', name:'Taco Town', image:imagePath('taco_town.jpg'), location:'Market Street', rating:4.0, opening:'10:00', closing:'22:00', phone:'+91-987650008', menu:[{id:'m9',name:'Beef Taco',price:120}]},
  { domain:'restaurants', name:'The Dessert Den', image:imagePath('dessert_den.jpg'), location:'Central Plaza', rating:4.7, opening:'09:00', closing:'23:00', phone:'+91-987650009', menu:[{id:'m10',name:'Chocolate Lava Cake',price:150}]},
  { domain:'restaurants', name:'Veggie Delight', image:imagePath('veggie_delight.jpg'), location:'Green Park', rating:4.4, opening:'08:30', closing:'21:30', phone:'+91-987650010', menu:[{id:'m11',name:'Salad Bowl',price:130}]}
];

const hotelSeed = [
  { domain:'hotels', name:'Hotel Royal', image:imagePath('royal_hotel.jpg'), location:'MG Road', rating:4.4, opening:'00:00', closing:'23:59', phone:'+91-999900001', extra:{rooms:50, priceFrom:3000}},
  { domain:'hotels', name:'Seaside Inn', image:imagePath('seaside_hotel.jpg'), location:'Beach Road', rating:4.6, opening:'00:00', closing:'23:59', phone:'+91-999900002', extra:{rooms:30, priceFrom:4500}},
  { domain:'hotels', name:'Budget Stay', image:imagePath('budget_hotel.jpg'), location:'Station Road', rating:3.9, opening:'00:00', closing:'23:59', phone:'+91-999900003', extra:{rooms:40, priceFrom:1200}},
  { domain:'hotels', name:'City Lodge', image:imagePath('citylodge.jpg'), location:'Market Street', rating:4.0, opening:'00:00', closing:'23:59', phone:'+91-999900004', extra:{rooms:20, priceFrom:3500}},
  { domain:'hotels', name:'Greenview Hotel', image:imagePath('greenview_hotel.jpg'), location:'Riverside', rating:4.3, opening:'00:00', closing:'23:59', phone:'+91-999900005', extra:{rooms:25, priceFrom:2800}},
  { domain:'hotels', name:'Mountain Retreat', image:imagePath('mountain_hotel.jpg'), location:'Hilltop', rating:4.7, opening:'00:00', closing:'23:59', phone:'+91-999900006', extra:{rooms:15, priceFrom:5000}},
  { domain:'hotels', name:'Comfort Suites', image:imagePath('comfort_hotel.jpg'), location:'Airport Road', rating:4.1, opening:'00:00', closing:'23:59', phone:'+91-999900007', extra:{rooms:60, priceFrom:3800}},
  { domain:'hotels', name:'Heritage Hotel', image:imagePath('heritage_hotel.jpg'), location:'Old City', rating:4.5, opening:'00:00', closing:'23:59', phone:'+91-999900008', extra:{rooms:35, priceFrom:4200}},
  { domain:'hotels', name:'Lakeside Resort', image:imagePath('lakeside_resort.jpg'), location:'Lake View', rating:4.8, opening:'00:00', closing:'23:59', phone:'+91-999900009', extra:{rooms:20, priceFrom:6000}},
  { domain:'hotels', name:'Downtown Inn', image:imagePath('downtown_hotel.jpg'), location:'Downtown', rating:4.0, opening:'00:00', closing:'23:59', phone:'+91-999900010', extra:{rooms:80, priceFrom:2500}}
];
const hospitalSeed = [
  { domain:'hospitals', name:'City Hospital', image:imagePath('city_hos.jpg'), location:'MG Road', rating:4.5, opening:'00:00', closing:'23:59', phone:'+91-888800001', extra:{specialties:['Cardiology','Orthopedics'], beds:200}},
  { domain:'hospitals', name:'Sunrise Clinic', image:imagePath('sunrise_hos.jpg'), location:'Lake View', rating:4.2, opening:'08:00', closing:'20:00', phone:'+91-888800002', extra:{specialties:['General','Pediatrics'], beds:40}},
  { domain:'hospitals', name:'Green Cross Hospital', image:imagePath('green_cross_hos.jpg'), location:'Market Road', rating:4.6, opening:'00:00', closing:'23:59', phone:'+91-888800003', extra:{specialties:['Neurology','Dermatology'], beds:150}},
  { domain:'hospitals', name:'Lotus Multispeciality', image:imagePath('lotus_hos.jpg'), location:'Sector 5', rating:4.3, opening:'00:00', closing:'23:59', phone:'+91-888800004', extra:{specialties:['Oncology','ENT'], beds:250}},
  { domain:'hospitals', name:'Hopewell Medical', image:imagePath('hopewell_hos.jpg'), location:'Ring Road', rating:4.0, opening:'09:00', closing:'21:00', phone:'+91-888800005', extra:{specialties:['General','Orthopedics'], beds:60}},
  { domain:'hospitals', name:'LifeCare Hospital', image:imagePath('lifecare_hos.jpg'), location:'Airport Road', rating:4.4, opening:'00:00', closing:'23:59', phone:'+91-888800006', extra:{specialties:['Gynecology','Cardiology'], beds:180}},
  { domain:'hospitals', name:'Metro City Hospital', image:imagePath('metrocity_hos.jpg'), location:'Downtown', rating:4.7, opening:'00:00', closing:'23:59', phone:'+91-888800007', extra:{specialties:['Nephrology','Pulmonology'], beds:300}},
  { domain:'hospitals', name:'Care & Cure Clinic', image:imagePath('care_cure.jpg'), location:'Main Bazaar', rating:3.9, opening:'07:00', closing:'19:00', phone:'+91-888800008', extra:{specialties:['General','Dental'], beds:30}},
  { domain:'hospitals', name:'Rainbow Hospital', image:imagePath('rainbow_hos.jpg'), location:'Central Plaza', rating:4.5, opening:'00:00', closing:'23:59', phone:'+91-888800009', extra:{specialties:['Pediatrics','Cardiology'], beds:220}},
  { domain:'hospitals', name:'Healing Hands Hospital', image:imagePath('healing_hos.jpg'), location:'Hill Road', rating:4.1, opening:'08:00', closing:'22:00', phone:'+91-888800010', extra:{specialties:['Orthopedics','Physiotherapy'], beds:100}}
];
const educationSeed = [
  { domain:'education', name:'Bright Future School', image:imagePath('bright_future_scl.jpg'), location:'Sector 2', rating:4.4, opening:'08:00', closing:'15:00', phone:'+91-777700001', extra:{type:'School', students:1200}},
  { domain:'education', name:'Sunshine Kindergarten', image:imagePath('sunshine.jpg'), location:'Market Lane', rating:4.2, opening:'09:00', closing:'13:00', phone:'+91-777700002', extra:{type:'Play School', students:300}},
  { domain:'education', name:'City College', image:imagePath('city_college.jpg'), location:'Downtown', rating:4.6, opening:'09:00', closing:'17:00', phone:'+91-777700003', extra:{type:'College', students:2000}},
  { domain:'education', name:'Tech Institute', image:imagePath('tech_institute.jpg'), location:'Ring Road', rating:4.5, opening:'09:00', closing:'18:00', phone:'+91-777700004', extra:{type:'Training Center', students:800}},
  { domain:'education', name:'Smart Coaching Center', image:imagePath('smart_coaching.jpg'), location:'High Street', rating:4.1, opening:'07:00', closing:'20:00', phone:'+91-777700005', extra:{type:'Coaching', students:500}},
  { domain:'education', name:'Riverdale High School', image:imagePath('river_school.jpg'), location:'Lake View', rating:4.3, opening:'08:00', closing:'15:00', phone:'+91-777700006', extra:{type:'School', students:1000}},
  { domain:'education', name:'National Public School', image:imagePath('national_public_school.jpg'), location:'Airport Road', rating:4.5, opening:'08:30', closing:'15:30', phone:'+91-777700007', extra:{type:'School', students:1500}},
  { domain:'education', name:'SkillHub Academy', image:imagePath('skillhub.jpg'), location:'Central Park', rating:4.0, opening:'10:00', closing:'19:00', phone:'+91-777700008', extra:{type:'Training', students:600}},
  { domain:'education', name:'Green Valley School', image:imagePath('green_valley_school.jpg'), location:'Sector 9', rating:4.4, opening:'08:00', closing:'14:30', phone:'+91-777700009', extra:{type:'School', students:900}},
  { domain:'education', name:'Oxford Tutorials', image:imagePath('oxford_tutorial.jpg'), location:'Main Bazaar', rating:4.2, opening:'07:00', closing:'20:00', phone:'+91-777700010', extra:{type:'Coaching', students:350}}
];

const drivingSeed = [
  { domain: "driving-schools", name: "SpeedX Driving School", image: imagePath('speedx_driving.jpg'), location: "MG Road", rating: 4.6, phone: "+91-666600001" },
  { domain: "driving-schools", name: "Safe Drive Academy", image: imagePath('safe_drive.jpg'), location: "Sector 12", rating: 4.4, phone: "+91-666600002" },
  { domain: "driving-schools", name: "Highway Stars", image: imagePath('highway_driving.jpg'), location: "Old Town", rating: 4.3, phone: "+91-666600003" },
  { domain: "driving-schools", name: "Metro Driving", image: imagePath('metro_driving.jpg'), location: "Downtown", rating: 4.5, phone: "+91-666600004" },
  { domain: "driving-schools", name: "Smart Wheels", image: imagePath('smart_wheel.jpg'), location: "Airport Road", rating: 4.2, phone: "+91-666600005" },
  { domain: "driving-schools", name: "Road Master", image: imagePath('road_master.jpg'), location: "Green Park", rating: 4.1, phone: "+91-666600006" },
  { domain: "driving-schools", name: "Elite Driving", image: imagePath('elite_driving.jpg'), location: "Sector 8", rating: 4.6, phone: "+91-666600007" },
  { domain: "driving-schools", name: "Golden Wheels", image: imagePath('golden_wheels.jpg'), location: "Hilltop", rating: 4.7, phone: "+91-666600008" },
  { domain: "driving-schools", name: "Fast Track Driving", image: imagePath('fast_track_driving.jpg'), location: "Central Road", rating: 4.4, phone: "+91-666600009" },
  { domain: "driving-schools", name: "Ace Driving School", image: imagePath('ace_driving.jpg'), location: "Market Street", rating: 4.5, phone: "+91-666600010" },
];

const pgSeed = [
  { domain: "pg-hostels", name: "Sunrise PG", image: imagePath('sunrise_pg.jpg'), location: "Sector 7", rating: 4.3, phone: "+91-555500001" },
  { domain: "pg-hostels", name: "City Hostel", image: imagePath('city_hostel.jpg'), location: "Old Town", rating: 4.1, phone: "+91-555500002" },
  { domain: "pg-hostels", name: "Green Villa PG", image: imagePath('greenvilla_pg.jpg'), location: "Park Lane", rating: 4.5, phone: "+91-555500003" },
  { domain: "pg-hostels", name: "Metro PG", image: imagePath('metro_pg.jpg'), location: "Downtown", rating: 4.4, phone: "+91-555500004" },
  { domain: "pg-hostels", name: "Comfort Stay", image: imagePath('comfort_pg.jpg'), location: "Airport Road", rating: 4.2, phone: "+91-555500005" },
  { domain: "pg-hostels", name: "Happy Homes Hostel", image: imagePath('happy_home_hostel.jpg'), location: "Green Park", rating: 4.3, phone: "+91-555500006" },
  { domain: "pg-hostels", name: "Dream Hostel", image: imagePath('dream_hostel.jpg'), location: "Hilltop", rating: 4.6, phone: "+91-555500007" },
  { domain: "pg-hostels", name: "Elite PG", image: imagePath('elite_pg.jpg'), location: "Sector 9", rating: 4.4, phone: "+91-555500008" },
  { domain: "pg-hostels", name: "Star Hostel", image: imagePath('star_hostel.jpg'), location: "Market Street", rating: 4.1, phone: "+91-555500009" },
  { domain: "pg-hostels", name: "Royal PG", image: imagePath('royal_pg.jpg'), location: "Central Road", rating: 4.5, phone: "+91-555500010" },
];
const spaSeed = [
  { domain: "beauty-spa", name: "Glow Beauty Spa", image: imagePath('glow_beauty_spa.jpg'), location: "MG Road", rating: 4.5, phone: "+91-444400001" },
  { domain: "beauty-spa", name: "Relax & Rejuvenate", image: imagePath('relax_spa.jpg'), location: "Downtown", rating: 4.3, phone: "+91-444400002" },
  { domain: "beauty-spa", name: "Lotus Spa", image: imagePath('lotus_spa.jpg'), location: "Sector 10", rating: 4.4, phone: "+91-444400003" },
];

const gymSeed = [
  { domain: "gyms", name: "Muscle Factory", image: imagePath('muscle_gym.jpg'), location: "Lake View", rating: 4.6, phone: "+91-333300001" },
  { domain: "gyms", name: "FitLife Gym", image: imagePath('fitlife_gym.jpg'), location: "Central Road", rating: 4.4, phone: "+91-333300002" },
  { domain: "gyms", name: "Iron Paradise", image: imagePath('iron_gym.jpg'), location: "Market Street", rating: 4.7, phone: "+91-333300003" },
];


async function seed() {
  try {
    await mongoose.connect(MONGO, { useNewUrlParser:true, useUnifiedTopology:true });
    console.log('Connected to mongo for seed');
    // clear domainitems
    await DomainItem.deleteMany({});
    await DomainItem.insertMany([...restaurantSeed, ...hotelSeed,...hospitalSeed,...educationSeed,...drivingSeed,...pgSeed,...spaSeed,...gymSeed]);
    console.log('Seeded domain items');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
