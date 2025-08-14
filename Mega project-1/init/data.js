const sampleListings = 
    [
        {
          "title": "Sunny Beach Resort",
          "description": "A beautiful resort with stunning ocean views and luxurious amenities.",
          "location": "Malibu, California",
          "country": "USA",
          "price": 250,
          "image": "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
          
        },
        {
          "title": "Mountain Cabin Retreat",
          "description": "A cozy cabin in the mountains with breathtaking views and peaceful surroundings.",
          "location": "Aspen, Colorado",
          "country": "USA",
          "price": 300,
          "image": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    
          
        },
        {
          "title": "City Lights Apartment",
          "description": "A modern apartment in the heart of the city with all the conveniences of urban living.",
          "location": "New York, New York",
          "country": "USA",
          "price": 200,
          "image":  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    
          
        },
        {
          "title": "Desert Oasis Villa",
          "description": "A luxurious villa in the desert with private pools and amazing views.",
          "location": "Phoenix, Arizona",
          "country": "USA",
          "price": 350,
          "image": "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    
          
        },
        {
          "title": "Lakeside Cottage",
          "description": "A charming cottage by the lake, perfect for a peaceful getaway.",
          "location": "Lake Tahoe, Nevada",
          "country": "USA",
          "price": 280,
          "image": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
   
          
        },
        {
          "title": "Tropical Paradise Bungalow",
          "description": "A bungalow in a tropical paradise with beautiful beaches and vibrant culture.",
          "location": "Maui, Hawaii",
          "country": "USA",
          "price": 400,
          "image":  "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
   
          
        },
        {
          "title": "Historic Castle Stay",
          "description": "Stay in a historic castle with rich history and majestic architecture.",
          "location": "Edinburgh, Scotland",
          "country": "UK",
          "price": 500,
          "image": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    
          
        },
        {
          "title": "Countryside Farmhouse",
          "description": "A traditional farmhouse in the countryside with rustic charm.",
          "location": "Tuscany, Italy",
          "country": "Italy",
          "price": 320,
          "image": "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    
          
        },
        {
          "title": "Island Retreat",
          "description": "A secluded retreat on a private island with pristine beaches.",
          "location": "Bora Bora",
          "country": "French Polynesia",
          "price": 600,
          "image":"https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
   
          
        },
        {
          "title": "Ski Lodge",
          "description": "A cozy ski lodge with easy access to the slopes and mountain activities.",
          "location": "Whistler, British Columbia",
          "country": "Canada",
          "price": 450,
          "image": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
   
          
        },
        {
          "title": "Safari Camp",
          "description": "An adventurous camp in the savannah with opportunities for wildlife viewing.",
          "location": "Serengeti",
          "country": "Tanzania",
          "price": 700,
          "image":  "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FtcGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
          
          
        },
        {
          "title": "Mediterranean Villa",
          "description": "A luxurious villa overlooking the Mediterranean Sea with stunning views.",
          "location": "Santorini",
          "country": "Greece",
          "price": 500,
          "image": "https://images.unsplash.com/photo-1618140052121-39fc6db33972?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bG9kZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    
          
        },
        {
          "title": "Rainforest Treehouse",
          "description": "A unique treehouse experience in the heart of the rainforest.",
          "location": "Amazon Rainforest",
          "country": "Brazil",
          "price": 380,
          "image": "https://images.unsplash.com/photo-1602088113235-229c19758e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmVhY2glMjB2YWNhdGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
   
          
        },
        {
          "title": "Charming Bed and Breakfast",
          "description": "A quaint bed and breakfast with a homey feel and personalized service.",
          "location": "Charleston, South Carolina",
          "country": "USA",
          "price": 150,
          "image":  "https://images.unsplash.com/photo-1533619239233-6280475a633a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
   
          
        },
        {
          "title": "Wine Country Estate",
          "description": "A luxurious estate in wine country with vineyard views and tastings.",
          "location": "Napa Valley, California",
          "country": "USA",
          "price": 550,
          "image": "https://images.unsplash.com/photo-1602391833977-358a52198938?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
   
          
        },
        {
          "title": "Urban Loft",
          "description": "A stylish loft in the city with modern amenities and close to attractions.",
          "location": "Chicago, Illinois",
          "country": "USA",
          "price": 230,
          "image": "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    
          
        },
        {
          "title": "Beachfront Villa",
          "description": "A luxurious villa right on the beach with private access to the ocean.",
          "location": "Maldives",
          "country": "Maldives",
          "price": 800,
          "image": "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
  
          
        },
        {
          "title": "Chalet in the Alps",
          "description": "A beautiful chalet in the Alps with breathtaking mountain views.",
          "location": "Zermatt",
          "country": "Switzerland",
          "price": 600,
          "image": "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
   
          
        },
        {
          "title": "Riverfront Cabin",
          "description": "A peaceful cabin by the river, perfect for fishing and relaxation.",
          "location": "Boise, Idaho",
          "country": "USA",
          "price": 280,
          "image":"https://images.unsplash.com/photo-1585543805890-6051f7829f98?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJlYWNoJTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    
        }      
];

module.exports = { data: sampleListings };