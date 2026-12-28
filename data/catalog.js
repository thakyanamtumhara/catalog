// Sale91 Product Catalog Data
// Each product has: name, nickname, description, moq, sizes, sizeChart
// and EITHER a flat price block (colors, colorCodes, imageFiles, bulkPrices, samplePrice)
// OR a `tiers` array when the same garment sells at two rates depending on colour.
//
// tiers: [{ label, colors, colorCodes, imageFiles, imageDir, bulkPrices, samplePrice }]
//   bulkPrices is per-size and lines up 1:1 with `sizes`.
//   imageDir defaults to the product slug; a merged tier points at its old folder.
// `id` is explicit so a product can be moved or merged without breaking #product= links.
// `aliases` keeps retired ids resolving to the product that absorbed them.

const CATALOG_DATA = {
  siteName: "Sale91",
  baseUrl: "https://www.bulkplaintshirt.com/catalog",
  categories: [
    {
      id: "oversized-tees",
      name: "Oversized Tees",
      icon: "👕",
      color: "#2563eb",
      products: [
        {
          name: "Oversize 210gsm", shipKg: 0.27,
          videos: [
            { src: "/ph/vid/oversize-210gsm-red.mp4", poster: "/ph/vid/oversize-210gsm-red.jpg", color: "Red" }
          ],
          mainImage: "m2",
          id: "oversized-tees-0",
          nickname: "OS210",
          description: "Oversized Drop Shoulder 210gsm, Terry Cotton Loopknit Heavy Gauge, 100% Cotton Supercombed Red Lable Premium Fabric",
          sizeChart: "oversized",
          rate: 200,
          samplePrice: 239,
          moq: 10,
          colors: ["Black", "White", "Lavender", "Beige", "Red", "Sage Green", "Brown", "Off-white", "Orange", "Navy"],
          colorCodes: ["#222222", "#FFFFFF", "#DDBCE0", "#E4CB98", "#DC143C", "#BFD8C0", "#5F443E", "#F3EEE0", "#F75B02", "#2B3558"],
          imageFiles: [1,2,3,4,6,7,8,9,10,11,12],
          sizes: ["S", "M", "L", "XL", "XXL"],
          bulkPrices: [200, 200, 200, 200, 200],
          catalogUrl: "https://docs.google.com/presentation/d/1-GEQ5CGKgngbeximSerhnkD_2xyOj-FuvyQZhlPG3Dk/pub?start=false&loop=false&delayms=3000"
        },
        {
          name: "Oversize 180gsm", shipKg: 0.26,
          mainImage: "m2",
          id: "oversized-tees-2",
          nickname: "OS180",
          description: "Oversized Drop-shoulder 180gsm, 100% Cotton Supercombed Premium Quality Red Lable Fabric",
          sizeChart: "oversized",
          rate: 186,
          samplePrice: 223,
          moq: 10,
          colors: ["Black", "White"],
          colorCodes: ["#222222", "#FFFFFF"],
          imageFiles: [1],
          sizes: ["S", "M", "L", "XL", "XXL"],
          bulkPrices: [186, 186, 186, 186, 186],
          catalogUrl: "https://docs.google.com/presentation/d/1ZSWvKG4ZbGk2KtTKdunLvVfCDB3l_EwYXDVAZcKKIXs/pub?start=false&loop=false&delayms=3000"
        },
        {
          name: "Oversize 240gsm", shipKg: 0.32,
          videos: [
            { src: "/ph/vid/oversize-240gsm-royalblue-navy.mp4", poster: "/ph/vid/oversize-240gsm-royalblue-navy.jpg", color: "Royal Blue" },
            { src: "/ph/vid/oversize-240gsm-charcoal.mp4", poster: "/ph/vid/oversize-240gsm-charcoal.jpg", color: "Charcoal" }
          ],
          mainImage: "m2",
          id: "oversized-tees-1",
          nickname: "OS240",
          description: "Oversized Drop-shoulder, 240gsm, Terry cotton/Loopknit Heavy Gauge, 100% Cotton Premium Quality Biowash Fabric",
          sizeChart: "oversized",
          rate: 205,
          samplePrice: 245,
          moq: 10,
          colors: ["Black", "White", "Navy", "Red", "Maroon", "Off-white", "Beige", "Lavender", "Brown", "Rose Pink", "Charcoal", "Army Green", "Powder Blue", "Royal Blue"],
          colorCodes: ["#222222", "#FFFFFF", "#2B3558", "#DC143C", "#842A40", "#F3EEE0", "#E4CB98", "#DDBCE0", "#5F443E", "#E5A9A3", "#4C4E53", "#757A4B", "#97D5E3", "#2C4B93"],
          imageFiles: [1,2,3,4,5,6,7,8,9,10,11,12,13,15,16,17,18,19,20,21,22,23,24,25,26,27],
          sizes: ["XS", "S", "M", "L", "XL", "XXL"],
          bulkPrices: [205, 205, 205, 205, 205, 205],
          catalogUrl: "https://docs.google.com/presentation/d/e/2PACX-1vTwoQtM14uhd4-3HM7q6lmbFGDD8IJrbxfMSGHAdcT3yR8Yv3XZBBgedc0TKMLaFpQot9kUt8u2KYFB/pub?start=false&loop=false&delayms=3000"
        },
        {
          name: "Oversize 260gsm", shipKg: 0.35,
          videos: [
            { src: "/ph/vid/oversize-260gsm-white.mp4", poster: "/ph/vid/oversize-260gsm-white.jpg", color: "White" }
          ],
          id: "oversized-tees-5",
          nickname: "OS260",
          description: "Oversized Drop-shoulder 260gsm with MOON PATCH, Terry Loopknit 100% Cotton Premium Biowash",
          sizeChart: "oversized260",
          rate: 190,
          samplePrice: 275,
          moq: 10,
          colors: ["Black", "White"],
          colorCodes: ["#222222", "#FFFFFF"],
          imageFiles: ["1b","2b","3b","4b","5b","6b","7b","8b","9b"],
          mainImage: "m2",
          sizes: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "XXXL"],
          bulkPrices: [190, 195, 205, 220, 225, 230, 240, 255]
        },
        {
          name: "AcidWash Oversize", shipKg: 0.27,
          videos: [
            { src: "/ph/vid/acidwash-os-multi-v2.mp4", poster: "/ph/vid/acidwash-os-multi-v2.jpg" },
            { src: "/ph/vid/acidwash-os.mp4", poster: "/ph/vid/acidwash-os.jpg", color: "Black" },
            { src: "/ph/vid/acidwash-os-brown.mp4", poster: "/ph/vid/acidwash-os-brown.jpg", color: "Brown" },
            { src: "/ph/vid/acidwash-os-navy.mp4", poster: "/ph/vid/acidwash-os-navy.jpg", color: "Navy" },
            { src: "/ph/vid/acidwash-os-maroon.mp4", poster: "/ph/vid/acidwash-os-maroon.jpg", color: "Maroon" },
            { src: "/ph/vid/acidwash-os-armygreen-v2.mp4", poster: "/ph/vid/acidwash-os-armygreen-v2.jpg", color: "Army Green" },
            { src: "/ph/vid/acidwash-os-red-v2.mp4", poster: "/ph/vid/acidwash-os-red-v2.jpg", color: "Red" }
          ],
          mainImage: "m2",
          id: "oversized-tees-4",
          nickname: "Acid-OS",
          description: "AcidWash OS (Oversize Fit), 240gsm, 100% cotton Biowash French Terry Loopknit",
          sizeChart: "oversized",
          rate: 250,
          samplePrice: 300,
          moq: 10,
          colors: ["Black", "Brown", "Navy", "Maroon", "Red", "Army Green"],
          colorCodes: ["#5E6064", "#85553C", "#474B73", "#9A2350", "#DE3B74", "#97A388"],
          imageFiles: [1,2,3],
          sizes: ["XS", "S", "M", "L", "XL", "XXL"],
          bulkPrices: [250, 250, 250, 250, 250, 250],
          catalogUrl: "https://docs.google.com/presentation/d/e/2PACX-1vTkrBu6AtzfU5w-qu84ySWFrIOaVQNGR7-laG9PQfUV0P6Y9ate-SU7s6QSz7Qy9lJbos2S0a8ffn4L/pub?start=false&loop=false&delayms=3000"
        },
        {
          name: "Boxy Fit", shipKg: 0.26,
          id: "oversized-tees-3",
          hidden: true,
          nickname: "Boxy",
          description: "Boxy Fit Drop-shoulder Tshirt, 180gsm, 100% Cotton Supercombed Premium Quality Red Lable Fabric",
          sizeChart: "boxy",
          rate: 175,
          samplePrice: 204,
          moq: 10,
          colors: ["Black", "White"],
          colorCodes: ["#222222", "#FFFFFF"],
          imageFiles: [1,2,4,5,6],
          sizes: ["XS", "S", "M", "L", "XL", "XXL"],
          bulkPrices: [175, 175, 175, 175, 175, 175],
          catalogUrl: "https://docs.google.com/presentation/d/e/2PACX-1vTiAKoubYbfn-ByHz3ttHo_XuOiy4rcIeCzSyBNVTh2wAuvic1erLuvE-ry6d3taBYx8q7x8PzbwX8b/pub?start=false&loop=false&delayms=3000"
        }
      ]
    },
    {
      id: "roundneck-tees",
      name: "Round Neck Tees",
      icon: "👕",
      color: "#16a34a",
      products: [
        {
          name: "True Biowash Round Neck", shipKg: 0.21,
          videos: [
            { src: "/ph/vid/true-bio-rneck-navy.mp4", poster: "/ph/vid/true-bio-rneck-navy.jpg", color: "Navy" },
            { src: "/ph/vid/true-bio-rneck-mustardyellow.mp4", poster: "/ph/vid/true-bio-rneck-mustardyellow.jpg", color: "Mustard Yellow" },
            { src: "/ph/vid/true-bio-rneck-grey.mp4", poster: "/ph/vid/true-bio-rneck-grey.jpg", color: "Grey" },
            { src: "/ph/vid/true-bio-rneck-white.mp4", poster: "/ph/vid/true-bio-rneck-white.jpg", color: "White" },
            { src: "/ph/vid/true-bio-vs-bio-rneck-white.mp4", poster: "/ph/vid/true-bio-vs-bio-rneck-white.jpg", color: "White" }
          ],
          mainImage: "m2",
          id: "roundneck-tees-0",
          nickname: "True Bio",
          description: "Regular Fit, True Biowash Round neck, 180gsm, 100% Cotton Supercombed Premium Quality Red Lable Fabric",
          sizeChart: "roundneck",
          rate: 158,
          samplePrice: 195,
          moq: 10,
          colors: ["Black", "White", "Maroon", "Navy", "Mustard Yellow", "Red", "Bottle Green", "Beige", "Royal Blue", "Lavender", "Sky", "Grey", "Bhagwa", "Army Green"],
          colorCodes: ["#222222", "#FFFFFF", "#842A40", "#2B3558", "#E6A817", "#DC143C", "#1F4F42", "#E4CB98", "#2250B4", "#DDBCE0", "#86D8E8", "#BABEC2", "#E8630C", "#757A4B"],
          imageFiles: [1,2,3,4,5,6,8,9,10,11,12,13,14],
          sizes: ["36", "38", "40", "42", "44", "46"],
          bulkPrices: [158, 158, 158, 158, 163, 163],
          catalogUrl: "https://docs.google.com/presentation/d/1MCJxT2_EhphgNGgXjygNS9n58P3tJgavzDzmKfUNQB0/pub?start=false&loop=false&delayms=3000"
        },
        {
          name: "Biowash Round Neck", shipKg: 0.21,
          videos: [
            { src: "/ph/vid/bio-rneck-white.mp4", poster: "/ph/vid/bio-rneck-white.jpg", color: "White" },
            { src: "/ph/vid/true-bio-vs-bio-rneck-white.mp4", poster: "/ph/vid/true-bio-vs-bio-rneck-white.jpg", color: "White" }
          ],
          mainImage: "m2",
          id: "roundneck-tees-1",
          nickname: "YL Bio",
          description: "Regular Fit, Biowash Round neck, 180gsm, 100% Cotton Premium Quality Fabric",
          sizeChart: "roundneck",
          rate: 150,
          samplePrice: 185,
          moq: 10,
          colors: ["Black", "White", "Navy", "Red", "Brown", "Maroon", "Charcoal", "Off-white", "Rose Pink"],
          colorCodes: ["#222222", "#FFFFFF", "#2B3558", "#DC143C", "#5F443E", "#842A40", "#4C4E53", "#F3EEE0", "#E5A9A3"],
          imageFiles: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,26,27],
          sizes: ["36", "38", "40", "42", "44", "46"],
          bulkPrices: [150, 150, 150, 150, 155, 155],
          catalogUrl: "https://docs.google.com/presentation/d/e/2PACX-1vS-IYqDUp9Xtyls2ks1pLkE4JT9LgS2SX8IgomwpkK-xK23XoKC7lykAK1yRnJ7orjQ_Lw0laWU0d5M/pub?start=false&loop=false&delayms=3000"
        },
        {
          name: "Sublimation T-Shirt", shipKg: 0.21,
          videos: [
            { src: "/ph/vid/sublimation.mp4", poster: "/ph/vid/sublimation.jpg" }
          ],
          mainImage: "m2",
          id: "roundneck-tees-3",
          nickname: "Sublimation",
          description: "Regular Fit Round neck, 200gsm, Cotton Feel Polyester Sublimation tshirt, Premium Quality Sarina Knitting Type",
          sizeChart: "roundneck",
          rate: 120,
          samplePrice: 146,
          moq: 10,
          colors: ["White"],
          colorCodes: ["#FFFFFF"],
          imageFiles: [1,2,3,4,5,6],
          sizes: ["36", "38", "40", "42", "44", "46"],
          bulkPrices: [120, 120, 120, 120, 125, 125],
          catalogUrl: "https://docs.google.com/presentation/d/1flL8p0VuI5twjdg7qM54wlJqAJkJzPlNKu1PERSbOtE/pub?start=false&loop=false&delayms=3000"
        },
        {
          name: "Non Bio Round Neck", shipKg: 0.21,
          videos: [
            { src: "/ph/vid/non-bio-rneck-5-colours.mp4", poster: "/ph/vid/non-bio-rneck-5-colours.jpg" }
          ],
          id: "roundneck-tees-2",
          nickname: "NBio",
          description: "Non Bio Round neck, 180gsm, 88% Cotton, 12% Polyester",
          sizeChart: "roundneck",
          rate: 107,
          samplePrice: 131,
          moq: 10,
          colors: ["Black", "White", "Navy", "Off-white", "Red"],
          colorCodes: ["#222222", "#FFFFFF", "#2B3558", "#F3EEE0", "#DC143C"],
          imageFiles: [1,2,3,4,5,6,7,8,9,10,11,12,13,14],
          sizes: ["36", "38", "40", "42", "44", "46"],
          bulkPrices: [107, 107, 107, 107, 112, 112],
          catalogUrl: "https://docs.google.com/presentation/d/1ru4nIzCmrIIZInYCBpBasU9wxbF4gPYb89OF_zc89jw/pub?start=false&loop=false&delayms=3000"
        },
        {
          name: "Women Rneck", shipKg: 0.2,
          videos: [
            { src: "/ph/vid/women-rneck-4-colours-180gsm.mp4", poster: "/ph/vid/women-rneck-4-colours-180gsm.jpg" }
          ],
          slug: "women-rneck",
          id: "roundneck-tees-4",
          nickname: "Women",
          description: "Women's Round Neck T-shirt, 180gsm, Lycra, Premium Quality Red Label Fabric",
          sizeChart: "womenrneck",
          rate: 170,
          samplePrice: 209,
          moq: 10,
          colors: ["Baby Pink", "Rose Pink", "Light Brown", "Peach"],
          colorCodes: ["#E46C9A", "#F5A1AC", "#DDD5C0", "#F08374"],
          imageFiles: [1,2,3,4],
          sizes: ["S", "M", "L", "XL", "XXL"],
          bulkPrices: [170, 170, 170, 170, 170]
        }
      ]
    },
    {
      id: "polo-tees",
      name: "Polo T-Shirts",
      icon: "👔",
      color: "#7c3aed",
      products: [
        {
          name: "Premium Polo", shipKg: 0.26,
          videos: [
            { src: "/ph/vid/premium-polo-white.mp4", poster: "/ph/vid/premium-polo-white.jpg", color: "White" }
          ],
          mainImage: "m2",
          id: "polo-tees-0",
          nickname: "Bio Polo",
          description: "Most Premium Honeycomb Polo, 220gsm, 100% Cotton Supercombed Red Lable Fabric",
          sizeChart: "roundneck",
          rate: 249,
          samplePrice: 305,
          moq: 10,
          colors: ["Black", "White", "Navy", "Maroon"],
          colorCodes: ["#222222", "#FFFFFF", "#2B3558", "#842A40"],
          imageFiles: [1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18,19],
          sizes: ["36", "38", "40", "42", "44", "46"],
          bulkPrices: [249, 249, 249, 249, 249, 255],
          catalogUrl: "https://docs.google.com/presentation/d/1iTL0Hh77Eo_XlrKsIkPOcM2VpBegXbLpextEKLQhVs4/pub?start=false&loop=false&delayms=3000"
        },
        {
          name: "Cotton Polo", shipKg: 0.26,
          videos: [
            { src: "/ph/vid/cotton-polo.mp4", poster: "/ph/vid/cotton-polo.jpg" }
          ],
          mainImage: "m2",
          id: "polo-tees-1",
          nickname: "Polo",
          description: "Cotton Matty Polo neck, 220gsm, 88% Cotton, 12% Polyester",
          sizeChart: "roundneck",
          rate: 187,
          samplePrice: 224,
          moq: 10,
          colors: ["Black", "White", "Navy", "Grey", "Maroon", "Charcoal", "Red"],
          colorCodes: ["#222222", "#FFFFFF", "#2B3558", "#BABEC2", "#842A40", "#4C4E53", "#DC143C"],
          imageFiles: [1,2,3,4,5,6,7,8,9,10,13,14,15,16,17],
          sizes: ["36", "38", "40", "42", "44", "46"],
          bulkPrices: [187, 187, 187, 187, 187, 192],
          catalogUrl: "https://docs.google.com/presentation/d/1D0FRyvgSLbBOmQLYzQfFxru1ggHtJJnUt6LL9LiTJy0/pub?start=false&loop=false&delayms=3000"
        }
      ]
    },
    {
      id: "hoodies",
      name: "Hoodies",
      icon: "🧥",
      color: "#dc2626",
      products: [
        {
          name: "Zip Hoodie", shipKg: 0.56,
          videos: [
            { src: "/ph/vid/zip-hoodie-black.mp4", poster: "/ph/vid/zip-hoodie-black.jpg", color: "Black" }
          ],
          mainImage: "m2",
          id: "hoodies-0",
          nickname: "Zipper",
          description: "Zipper Hoodie, 320gsm, Cotton Brushed Loopknit, 88% cotton, 12% polyester",
          sizeChart: "hoodie320",
          rate: 337,
          samplePrice: 402,
          moq: 10,
          colors: ["Black"],
          colorCodes: ["#222222"],
          imageFiles: [1,2,3,4,5],
          sizes: ["S", "M", "L", "XL", "XXL"],
          bulkPrices: [337, 337, 337, 337, 347],
          catalogUrl: "https://docs.google.com/presentation/d/e/2PACX-1vT1IROWs8tfoWyefLuIjrmoG_tY37dG5o37w0M93qVtwT0-3izDpbG-hmJTdFXDvs0Aqa0rWedLeNUo/pub?start=false&loop=false&delayms=3000"
        },
        {
          name: "Hoodie 320gsm", shipKg: 0.56,
          videos: [
            { src: "/ph/vid/hoodie-320gsm-black-v2.mp4", poster: "/ph/vid/hoodie-320gsm-black-v2.jpg", color: "Black" },
            { src: "/ph/vid/hoodie-320gsm-white.mp4", poster: "/ph/vid/hoodie-320gsm-white.jpg", color: "White" },
            { src: "/ph/vid/hoodie-320gsm-navy.mp4", poster: "/ph/vid/hoodie-320gsm-navy.jpg", color: "Navy" }
          ],
          id: "hoodies-1",
          aliases: ["hoodies-2"],
          nickname: "Hood320",
          description: "Non-zipper Hoodie, 320gsm, Cotton Brushed Loopknit, 88% cotton, 12% polyester",
          sizeChart: "hoodie320",
          moq: 10,
          sizes: ["S", "M", "L", "XL", "XXL"],
          mainImage: "m2",
          tiers: [
            {
              label: "Black",
              imageDir: "hoodie-320gsm-black",
              colors: ["Black"],
              colorCodes: ["#222222"],
              imageFiles: [1,7,8],
              bulkPrices: [307, 307, 307, 307, 317],
              samplePrice: 378,
              catalogUrl: "https://docs.google.com/presentation/d/1S7a3FESEvHue-f9xHGDPMws6fE_JF9e15PtVrMSmG9s/pub?start=false&loop=false&delayms=3000"
            },
            {
              label: "Other colours",
              colors: ["White", "Navy", "Army Green", "Off-white", "Maroon", "Grey", "Red"],
              colorCodes: ["#FFFFFF", "#2B3558", "#555B49", "#F3EEE0", "#842A40", "#BABEC2", "#DC143C"],
              imageFiles: [1,2,3,4,5,9,10,12,13,14,15,16,17,18,19,20,21,22,23,24],
              bulkPrices: [337, 337, 337, 337, 347],
              samplePrice: 414,
              catalogUrl: "https://docs.google.com/presentation/d/1bZdvS00WpvB-10oAhea451upFGabmEB_n-dZnzENRXI/pub?start=false&loop=false&delayms=3000"
            }
          ]
        },
        {
          // Slug pinned to hoodie-430gsm: Search Console shows that URL ranks
          // position 2.0 for "430 gsm hoodie" while dropshoulder-hoodie-430gsm
          // ranks 49.5 for nothing. The display name is free to change; the URL
          // is not.
          name: "Dropshoulder Hoodie 430gsm", shipKg: 0.75,
          videos: [
            { src: "/ph/vid/hoodie-430gsm-black-v2.mp4", poster: "/ph/vid/hoodie-430gsm-black-v2.jpg", color: "Black" }
          ],
          slug: "hoodie-430gsm",
          id: "hoodies-3",
          aliases: ["hoodies-4"],
          nickname: "Hood430",
          description: "Most Heavy Non-zipper Dropshoulder Hoodie, 430gsm, Cotton Brushed Loopknit, 88% cotton, 12% polyester",
          sizeChart: "hoodie430",
          moq: 10,
          sizes: ["S", "M", "L", "XL", "XXL"],
          mainImage: "m2",
          tiers: [
            {
              label: "Black",
              imageDir: "dropshoulder-hoodie-430gsm",
              colors: ["Black"],
              colorCodes: ["#222222"],
              imageFiles: [1,10,11],
              bulkPrices: [402, 402, 402, 402, 412],
              samplePrice: 490,
              catalogUrl: "https://docs.google.com/presentation/d/119FQyCCKCqc2Si878vU_poGgxukTEFFUAXz1xU1Jsyo/pub?start=false&loop=false&delayms=3000"
            },
            {
              label: "Other colours",
              colors: ["Navy", "White", "Off-white"],
              colorCodes: ["#2B3558", "#FFFFFF", "#F3EEE0"],
              imageFiles: [1,2,3,7,8,12,13,14],
              bulkPrices: [440, 440, 440, 440, 450],
              samplePrice: 524,
              catalogUrl: "https://docs.google.com/presentation/d/e/2PACX-1vTydxbnJ0832GdVgDfVvgQhq8rOH9kVYJzBLrTRm2gsronXoAy2R_nIl3G0o4DgrR-oZrb3D1GjXVNv/pub?start=false&loop=false&delayms=3000"
            }
          ]
        },
        {
          name: "Kids Hoodie", shipKg: 0.3,
          videos: [
            { src: "/ph/vid/kids-hoodie-black.mp4", poster: "/ph/vid/kids-hoodie-black.jpg", color: "Black" }
          ],
          slug: "kids-hoodie",
          id: "hoodies-5",
          nickname: "KidsHood",
          description: "Kids Non-zipper Hoodie, drawstring hood, ribbed cuffs and hem, 320gsm, Cotton Brushed Loopknit, 88% cotton, 12% polyester",
          sizeChart: "kidshoodie",
          rate: 200,
          samplePrice: 250,
          moq: 10,
          colors: ["Black"],
          colorCodes: ["#222222"],
          imageFiles: [1,2,3,4,5],
          sizes: ["3-4 Year", "5-6", "7-8", "9-10", "11-12"],
          bulkPrices: [200, 200, 200, 210, 210]
        }
      ]
    },
    {
      id: "sweatshirts",
      name: "Sweatshirts & Jackets",
      icon: "🧥",
      color: "#ea580c",
      products: [
        {
          name: "Sweatshirt", shipKg: 0.46,
          videos: [
            { src: "/ph/vid/sweatshirt-offwhite.mp4", poster: "/ph/vid/sweatshirt-offwhite.jpg", color: "Off-white" },
            { src: "/ph/vid/sweatshirt-maroon.mp4", poster: "/ph/vid/sweatshirt-maroon.jpg", color: "Maroon" }
          ],
          id: "sweatshirts-0",
          aliases: ["sweatshirts-1"],
          nickname: "Sweatshirt",
          description: "Sweatshirt, 320gsm, Cotton Brushed Loopknit, 88% cotton, 12% polyester",
          sizeChart: "hoodie320",
          moq: 10,
          sizes: ["S", "M", "L", "XL", "XXL"],
          mainImage: "7",
          tiers: [
            {
              label: "Black, Navy",
              colors: ["Black", "Navy"],
              colorCodes: ["#222222", "#2B3558"],
              // 1.webp is the watermarked twin of m.webp and 19.webp is byte-identical
              // to 7.webp — both were showing as duplicate slides.
              imageFiles: [4,5,6,8,9],
              bulkPrices: [235, 235, 235, 235, 245],
              samplePrice: 286,
              catalogUrl: "https://docs.google.com/presentation/d/1UbsXeU0ykL8SVWzfuMT2-84ZFrizxoUTElEkoZ-g4A4/pub?start=false&loop=false&delayms=3000"
            },
            {
              label: "Maroon, White, Off-white",
              imageDir: "sweatshirt-2",
              colors: ["Maroon", "White", "Off-white"],
              colorCodes: ["#842A40", "#FFFFFF", "#F3EEE0"],
              imageFiles: [1,2,3,13,14,15,16,18],
              bulkPrices: [250, 250, 250, 250, 260],
              samplePrice: 298,
              catalogUrl: "https://docs.google.com/presentation/d/e/2PACX-1vQ-U20uFkZqVUmNUAWItRkBZUYKA_RQ2nVvohMze4SxmBWHW5itG0M_tKqVkkvuCh_BTZxOVi_QTw4B/pub?start=false&loop=false&delayms=3000"
            }
          ]
        }
      ]
    },
    {
      id: "kids-and-more",
      name: "Kids & Bottomwear",
      icon: "👶",
      color: "#f59e0b",
      products: [
        {
          name: "Kids Round Neck", shipKg: 0.16,
          id: "kids-and-more-0",
          nickname: "Kids",
          description: "True Biowash Kids Round neck, 180gsm, 100% Cotton Supercombed Premium Quality Red Lable Fabric",
          sizeChart: "kids",
          rate: 122,
          samplePrice: 154,
          moq: 10,
          colors: ["Black", "White", "Red", "Baby Pink", "Mustard Yellow"],
          colorCodes: ["#222222", "#FFFFFF", "#DC143C", "#F39CBB", "#E6A817"],
          imageFiles: [1,2,4,5],
          sizes: ["20", "22", "24", "26", "28", "30", "32", "34"],
          bulkPrices: [122, 122, 122, 122, 133, 133, 133, 133],
          catalogUrl: "https://docs.google.com/presentation/d/1fHmAJuC1mUIVDlJUGfsJATUYrtFFRsZSHuj3qynupmc/pub?start=false&loop=false&delayms=3000"
        },
        {
          name: "Shorts", shipKg: 0.25,
          hidden: true,
          mainImage: "m2",
          id: "kids-and-more-1",
          nickname: "Shorts",
          description: "240gsm, Terry cotton/Loopknit Heavy Gauge, 100% Cotton Supercombed Premium Quality Red Lable Fabric, (Zipper Left and Right pocket, 1 back pocket)",
          sizeChart: "shorts",
          rate: 217,
          samplePrice: 261,
          moq: 10,
          colors: ["Black", "Off-white", "Lavender", "Beige"],
          colorCodes: ["#222222", "#F3EEE0", "#DDBCE0", "#E4CB98"],
          imageFiles: [1,2,3,4,5,6,7,8],
          sizes: ["XS", "S", "M", "L", "XL"],
          bulkPrices: [217, 217, 217, 217, 217],
          catalogUrl: "https://docs.google.com/presentation/d/1afUhzGUsjkTeVSoNkWbN4YJIUaoIPNXns18VGp2Lpig/pub?start=false&loop=false&delayms=3000"
        },
        {
          name: "Baggy Pant",
          slug: "baggy-pant",
          id: "kids-and-more-2",
          nickname: "Baggy Pant",
          facts: true,
          preorder: true,
          description: "Baggy Pant, 240gsm, Elastic waist with drawstring, 2 side pockets (right one with zip)",
          sizeChart: "baggypant",
          rate: 230,
          samplePrice: 280,
          moq: 10,
          colors: ["Black", "Navy", "Grey Melange"],
          colorCodes: ["#222222", "#2B3558", "#BABEC2"],
          imageFiles: [2,3,4,5,6,7],
          imageAlts: ["Back", "Side", "Street look", "Waist and drawstring", "Flat", "Real photo of the pant"],
          sizes: ["S", "M", "L", "XL", "XXL"],
          bulkPrices: [230, 230, 230, 230, 230]
        }
      ]
    }
  ],
  dtf: {
    name: "DTF Print",
    id: "dtf-print",
    slug: "dtf-print",
    nickname: "DTF",
    tab: { id: "dtf", name: "DTF Print", icon: "🖨️", color: "#0e7490" },
    description: "DTF transfer sheets printed from your own designs, sent as a separate parcel from the T-shirts. You pay only for the length of sheet you use.",
    ways: [
      { title: "Upload a ready sheet", text: "Your own 22.8 in wide sheet, any length up to 390 in." },
      { title: "Upload any design", text: "Choose the width and the pieces. The website sets every piece on the sheet for you." }
    ],
    fileRule: "PNG or PDF with a transparent background, 250 DPI or more.",
    pricePerMetre: 130,
    gstPercent: 18,
    sheetWidthIn: 22.8,
    sheetWidthCm: 57.9,
    maxLengthIn: 390,
    dispatchFrom: "Separate parcel from T-shirts",
    orderUrl: "https://dtf.bulkplaintshirt.com/",
    mainImage: "m",
    mainCaption: "Fine lines in two colours on a black T-shirt",
    imageFiles: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    imageCaptions: [
      "Full-colour design on a black T-shirt",
      "Sleeve print on a hoodie",
      "Full-colour print on the back of a hoodie",
      "A detailed full-colour artwork on a black T-shirt",
      "White print on black",
      "White print on a brown T-shirt",
      "Grey shades and small text",
      "Bright pink with a full-colour design",
      "Many colours and fine details",
      "Big print on the back"
    ],
    videos: [
      { src: "/catalog/images/dtf-print/v01.mp4", poster: "/catalog/images/dtf-print/v01.webp", caption: "Our DTF printer at work" },
      { src: "/catalog/images/dtf-print/v02.mp4", poster: "/catalog/images/dtf-print/v02.webp", caption: "Printing in colour, then the powder step" }
    ]
  }
};
