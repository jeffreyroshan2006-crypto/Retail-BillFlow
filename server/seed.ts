import "dotenv/config";
import { db } from "./db";
import { users, products, suppliers, customers } from "@shared/schema";
import { hashPassword } from "./auth";

async function seed() {
    console.log("🌱 Starting database seeding...");

    try {
        const hashedPassword = await hashPassword("admin123");
        const [adminUser] = await db.insert(users).values({
            username: "admin", password: hashedPassword, role: "admin", name: "Administrator",
        }).onConflictDoNothing().returning();

        const [supplier] = await db.insert(suppliers).values({
            name: "General Supplies Co.", contactInfo: "+91 9876543210", address: "123 Market Street, Mumbai",
        }).onConflictDoNothing().returning();

        const p = (name: string, cat: string, price: string, sell: string, tax: string, q: number) => ({
            name, category: cat, sku: `SKU_${Math.random().toString(36).substring(7).toUpperCase()}`,
            stockQuantity: q, purchasePrice: price, sellingPrice: sell, taxRate: tax, supplierId: supplier?.id
        });

        const sampleProducts = [
            p("Amul Taza Milk 1L", "Dairy", "50", "54", "0", 100), p("Amul Gold Milk 1L", "Dairy", "62", "66", "0", 80), p("Mother Dairy Milk 1L", "Dairy", "50", "54", "0", 60), p("Amul Butter 100g", "Dairy", "55", "60", "12", 150), p("Amul Butter 500g", "Dairy", "260", "285", "12", 40), p("Milky Mist Paneer 200g", "Dairy", "80", "95", "5", 60), p("Nandini Ghee 500ml", "Dairy", "310", "340", "12", 50), p("Amul Cheese Cubes 200g", "Dairy", "110", "130", "12", 100), p("Modern Bread Wheat", "Bakery", "40", "45", "0", 40), p("Britannia White Bread", "Bakery", "35", "40", "0", 50), p("Britannia Fruit Bun", "Bakery", "15", "20", "5", 50), p("Pillsbury Choco Cake 150g", "Bakery", "60", "75", "18", 30), p("Aashirvaad Atta 5kg", "Groceries", "210", "240", "0", 200), p("Aashirvaad Atta 10kg", "Groceries", "410", "460", "0", 100), p("Pillsbury Atta 5kg", "Groceries", "200", "230", "0", 100), p("India Gate Basmati 1kg", "Groceries", "110", "135", "5", 150), p("India Gate Basmati 5kg", "Groceries", "530", "650", "5", 80), p("Kohinoor Basmati 1kg", "Groceries", "120", "145", "5", 100), p("Fortune Soya Health 1L", "Groceries", "125", "145", "5", 120), p("Saffola Gold Oil 1L", "Groceries", "160", "190", "5", 100), p("Dhara Mustard Oil 1L", "Groceries", "130", "160", "5", 80), p("Tata Salt 1kg", "Groceries", "20", "28", "0", 300), p("Aashirvaad Salt 1kg", "Groceries", "20", "28", "0", 150), p("Madhur Sugar 1kg", "Groceries", "42", "55", "5", 250), p("Tata Sampann Toor Dal 1kg", "Groceries", "130", "165", "0", 100), p("Tata Sampann Moong Dal 1kg", "Groceries", "110", "145", "0", 100), p("Tata Sampann Chana Dal 1kg", "Groceries", "90", "125", "0", 120), p("Rajdhani Besan 500g", "Groceries", "45", "60", "5", 150), p("Bikano Maida 500g", "Groceries", "30", "45", "5", 100), p("Rajdhani Sooji 500g", "Groceries", "35", "50", "5", 120), p("Everest Garam Masala 100g", "Spices", "65", "82", "5", 200), p("Everest Chhole Masala 100g", "Spices", "60", "75", "5", 150), p("MDH Kitchen King 100g", "Spices", "70", "85", "5", 150), p("MDH Deggi Mirch 100g", "Spices", "75", "92", "5", 200), p("MDH Haldi Powder 200g", "Spices", "45", "60", "5", 180), p("Catch Turmeric Powder 200g", "Spices", "50", "65", "5", 150), p("Catch Coriander Powder 200g", "Spices", "55", "70", "5", 150), p("MTR Sambar Powder 200g", "Spices", "70", "88", "5", 120), p("MTR Rasam Powder 200g", "Spices", "65", "82", "5", 100), p("Aashirvaad Chilli Powder 200g", "Spices", "80", "105", "5", 100), p("Red Label Tea 500g", "Beverages", "220", "260", "5", 100), p("Taj Mahal Tea 250g", "Beverages", "140", "175", "5", 100), p("Tata Premium Tea 500g", "Beverages", "200", "240", "5", 150), p("Nescafe Classic 50g", "Beverages", "130", "160", "18", 120), p("Bru Gold Coffee 50g", "Beverages", "120", "145", "18", 120), p("Bournvita 500g", "Beverages", "210", "250", "18", 100), p("Horlicks 500g", "Beverages", "220", "265", "18", 80), p("Coca Cola 2.25L", "Beverages", "80", "99", "28", 100), p("Thums Up 2.25L", "Beverages", "80", "99", "28", 100), p("Sprite 2.25L", "Beverages", "80", "99", "28", 100), p("Frooti 1.2L", "Beverages", "60", "75", "12", 150), p("Maaza 1.2L", "Beverages", "60", "75", "12", 150), p("Real Mixed Fruit Juice 1L", "Beverages", "90", "115", "12", 100), p("Tropicana Orange 1L", "Beverages", "95", "120", "12", 80), p("Bisleri Water 1L", "Beverages", "15", "20", "18", 500), p("Kinley Water 1L", "Beverages", "15", "20", "18", 300), p("Maggi Masala Noodles 140g", "Snacks", "25", "30", "18", 400), p("Yippee Noodles 280g", "Snacks", "45", "55", "18", 200), p("Lays Classic Salted 50g", "Snacks", "16", "20", "12", 300), p("Lays Magic Masala 50g", "Snacks", "16", "20", "12", 300), p("Kurkure Masala Munch 90g", "Snacks", "16", "20", "12", 250), p("Bingo Mad Angles 90g", "Snacks", "16", "20", "12", 200), p("Haldiram Bhujia Sev 400g", "Snacks", "90", "110", "12", 150), p("Haldiram Aloo Bhujia 400g", "Snacks", "95", "115", "12", 150), p("Haldiram Navrattan 400g", "Snacks", "95", "115", "12", 100), p("Britannia Good Day 250g", "Snacks", "35", "45", "18", 200), p("Britannia Marie Gold 250g", "Snacks", "25", "35", "18", 300), p("Parle-G 800g", "Snacks", "70", "85", "18", 150), p("Sunfeast Dark Fantasy 75g", "Snacks", "30", "40", "18", 100), p("Oreo Vanilla 120g", "Snacks", "30", "40", "18", 120), p("Cadbury Dairy Milk 13.2g", "Snacks", "8", "10", "18", 300), p("Cadbury Silk 60g", "Snacks", "60", "80", "18", 100), p("KitKat 38g", "Snacks", "20", "25", "18", 200), p("Kissan Jam 500g", "Snacks", "130", "160", "18", 100), p("Kissan Tomato Ketchup 950g", "Snacks", "110", "145", "12", 120), p("Maggi Pichkoo 90g", "Snacks", "12", "16", "12", 200), p("Colgate Max Fresh 150g", "Personal Care", "80", "105", "18", 150), p("Pepsodent 150g", "Personal Care", "75", "95", "18", 100), p("Sensodyne 75g", "Personal Care", "120", "150", "18", 80), p("Lifebuoy Soap 4x100g", "Personal Care", "100", "125", "18", 200), p("Dettol Soap 4x75g", "Personal Care", "120", "145", "18", 150), p("Dove Soap 3x100g", "Personal Care", "150", "185", "18", 100), p("Sunsilk Shampoo 340ml", "Personal Care", "190", "230", "18", 80), p("Head & Shoulders 340ml", "Personal Care", "220", "275", "18", 100), p("Patanjali Dant Kanti 200g", "Personal Care", "80", "105", "18", 100), p("Himalaya Face Wash 100ml", "Personal Care", "130", "165", "18", 120), p("Bajaj Almond Drops 200ml", "Personal Care", "120", "150", "18", 80), p("Parachute Coconut Oil 500ml", "Personal Care", "180", "220", "18", 120), p("Surf Excel Matic 1kg", "Home Care", "200", "240", "18", 100), p("Ariel Matic 1kg", "Home Care", "220", "260", "18", 100), p("Tide Plus 1kg", "Home Care", "100", "125", "18", 150), p("Vim Dishwash Bar 300g", "Home Care", "20", "28", "18", 300), p("Vim Liquid 500ml", "Home Care", "90", "115", "18", 200), p("Lizol Floor Cleaner 1L", "Home Care", "160", "195", "18", 100), p("Hit Mosquito Spray 400ml", "Home Care", "190", "230", "18", 80), p("Odonil Room Freshener 50g", "Home Care", "40", "55", "18", 150), p("Comfort Fabric C 860ml", "Home Care", "190", "230", "18", 80), p("Harpic Toilet Cleaner 1L", "Home Care", "160", "195", "18", 120), p("Colin Glass Cleaner 500ml", "Home Care", "80", "100", "18", 100), p("All Out Refill", "Home Care", "60", "75", "18", 200), p("Good Knight Liquid", "Home Care", "65", "80", "18", 200), p("Kleenex Tissues 100s", "Home Care", "80", "110", "18", 100), p("Scotch Brite Scrub Pad", "Home Care", "12", "15", "18", 400)
        ];

        for (const product of sampleProducts) {
            await db.insert(products).values(product).onConflictDoNothing();
        }
        console.log(`✅ Created ${sampleProducts.length} diverse Indian products`);

        await db.insert(customers).values({
            name: "Walk-in Customer", phone: "0000000000", loyaltyPoints: 0,
        }).onConflictDoNothing();
        
        console.log("\n🎉 Database seeding completed successfully!");
    } catch (error) {
        console.error("❌ Error seeding database:", error);
    } finally {
        process.exit(0);
    }
}

seed();
