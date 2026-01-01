import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database...');

    // Create categories
    const categories = await Promise.all([
        prisma.category.upsert({
            where: { slug: 'monitors' },
            update: {},
            create: { slug: 'monitors', name: 'Monitors', icon: 'monitor' },
        }),
        prisma.category.upsert({
            where: { slug: 'keyboards' },
            update: {},
            create: { slug: 'keyboards', name: 'Keyboards', icon: 'keyboard' },
        }),
        prisma.category.upsert({
            where: { slug: 'mice' },
            update: {},
            create: { slug: 'mice', name: 'Mice', icon: 'mouse' },
        }),
        prisma.category.upsert({
            where: { slug: 'desks' },
            update: {},
            create: { slug: 'desks', name: 'Desks', icon: 'table' },
        }),
        prisma.category.upsert({
            where: { slug: 'chairs' },
            update: {},
            create: { slug: 'chairs', name: 'Chairs', icon: 'armchair' },
        }),
        prisma.category.upsert({
            where: { slug: 'lighting' },
            update: {},
            create: { slug: 'lighting', name: 'Lighting', icon: 'lamp' },
        }),
        prisma.category.upsert({
            where: { slug: 'audio' },
            update: {},
            create: { slug: 'audio', name: 'Audio', icon: 'headphones' },
        }),
        prisma.category.upsert({
            where: { slug: 'accessories' },
            update: {},
            create: { slug: 'accessories', name: 'Accessories', icon: 'box' },
        }),
    ]);

    console.log(`✅ Created ${categories.length} categories`);

    // Create devices
    const devices = await Promise.all([
        prisma.device.upsert({
            where: { slug: 'lg-27gp950-b' },
            update: {},
            create: {
                slug: 'lg-27gp950-b',
                name: 'LG 27GP950-B UltraGear',
                brand: 'LG',
                category: 'monitors',
                description: '27" 4K Nano IPS Gaming Monitor with 144Hz refresh rate and 1ms response time.',
                price: 799.99,
                amazonUrl: 'https://amazon.com/dp/B094RWMN8K',
                rating: 4.7,
                featured: true,
                specs: JSON.stringify({
                    size: '27 inches',
                    resolution: '3840 x 2160',
                    panel: 'Nano IPS',
                    refreshRate: '144Hz',
                    responseTime: '1ms',
                }),
            },
        }),
        prisma.device.upsert({
            where: { slug: 'logitech-mx-keys-s' },
            update: {},
            create: {
                slug: 'logitech-mx-keys-s',
                name: 'Logitech MX Keys S',
                brand: 'Logitech',
                category: 'keyboards',
                description: 'Premium wireless keyboard with smart backlighting and Easy-Switch for up to 3 devices.',
                price: 109.99,
                amazonUrl: 'https://amazon.com/dp/B0BKW1QV3W',
                rating: 4.8,
                featured: true,
                specs: JSON.stringify({
                    connectivity: 'Bluetooth, USB receiver',
                    battery: 'Rechargeable, up to 10 days',
                    backlit: 'Yes, smart backlighting',
                    layout: 'Full-size',
                }),
            },
        }),
        prisma.device.upsert({
            where: { slug: 'logitech-mx-master-3s' },
            update: {},
            create: {
                slug: 'logitech-mx-master-3s',
                name: 'Logitech MX Master 3S',
                brand: 'Logitech',
                category: 'mice',
                description: 'Quiet clicks, 8K DPI tracking, and MagSpeed scroll wheel for ultimate productivity.',
                price: 99.99,
                amazonUrl: 'https://amazon.com/dp/B09HM94VDS',
                rating: 4.8,
                featured: true,
                specs: JSON.stringify({
                    dpi: '8000',
                    buttons: 7,
                    battery: '70 days',
                    connectivity: 'Bluetooth, USB receiver',
                }),
            },
        }),
        prisma.device.upsert({
            where: { slug: 'autonomous-smartdesk-pro' },
            update: {},
            create: {
                slug: 'autonomous-smartdesk-pro',
                name: 'Autonomous SmartDesk Pro',
                brand: 'Autonomous',
                category: 'desks',
                description: 'Electric standing desk with programmable height presets and whisper-quiet motors.',
                price: 699.00,
                amazonUrl: 'https://amazon.com',
                rating: 4.6,
                featured: true,
                specs: JSON.stringify({
                    heightRange: '26.2" - 52"',
                    liftCapacity: '310 lbs',
                    size: '53" x 29"',
                    motor: 'Dual motor',
                }),
            },
        }),
        prisma.device.upsert({
            where: { slug: 'caldigit-ts4' },
            update: {},
            create: {
                slug: 'caldigit-ts4',
                name: 'CalDigit TS4 Thunderbolt Station',
                brand: 'CalDigit',
                category: 'accessories',
                description: '18 ports, 98W charging, supports dual 6K displays. The ultimate docking station.',
                price: 399.99,
                amazonUrl: 'https://amazon.com/dp/B09GK8LBWS',
                rating: 4.8,
                featured: true,
                specs: JSON.stringify({
                    ports: 18,
                    charging: '98W',
                    displays: 'Dual 6K or Triple 4K',
                    thunderbolt: '4',
                }),
            },
        }),
        prisma.device.upsert({
            where: { slug: 'benq-screenbar-halo' },
            update: {},
            create: {
                slug: 'benq-screenbar-halo',
                name: 'BenQ ScreenBar Halo',
                brand: 'BenQ',
                category: 'lighting',
                description: 'Wireless controller monitor light with backlight for immersive experiences.',
                price: 189.00,
                amazonUrl: 'https://amazon.com/dp/B08WT889V3',
                rating: 4.7,
                featured: false,
                specs: JSON.stringify({
                    colorTemp: '2700K - 6500K',
                    lumens: 500,
                    controller: 'Wireless',
                    backlight: 'Yes',
                }),
            },
        }),
    ]);

    console.log(`✅ Created ${devices.length} devices`);

    // Create desk setups
    const setup1 = await prisma.deskSetup.upsert({
        where: { slug: 'minimal-developer-setup' },
        update: {},
        create: {
            slug: 'minimal-developer-setup',
            title: 'Minimal Developer Setup',
            description: 'A clean, distraction-free workspace optimized for coding and deep work.',
            content: `# Minimal Developer Setup

This setup focuses on eliminating distractions while maintaining all the tools needed for productive coding sessions.

## Philosophy

Less is more. Every item on this desk serves a purpose. No RGB, no clutter—just the essentials.

## Key Features

- **Single ultrawide monitor** for immersive coding without neck strain
- **Mechanical keyboard** with tactile switches for satisfying feedback
- **Standing desk** for alternating between sitting and standing

## Cable Management

All cables run through a cable tray under the desk, with a single power strip hidden from view.`,
            authorName: 'Alex Chen',
            imageUrl: '/images/setups/minimal-dev.jpg',
            featured: true,
        },
    });

    const setup2 = await prisma.deskSetup.upsert({
        where: { slug: 'content-creator-battlestation' },
        update: {},
        create: {
            slug: 'content-creator-battlestation',
            title: 'Content Creator Battlestation',
            description: 'A dual-system setup for streaming, video editing, and gaming.',
            content: `# Content Creator Battlestation

This setup handles both creative work and gaming with a dedicated streaming PC.

## Dual PC Setup

- **Main PC**: For gaming and streaming
- **Secondary Mac**: For video editing and design work

## Audio Setup

Proper audio is crucial for content creation. This setup includes:
- XLR microphone with boom arm
- Audio interface with hardware monitoring
- Acoustic panels for better sound quality`,
            authorName: 'Jordan Lee',
            imageUrl: '/images/setups/creator-station.jpg',
            featured: true,
        },
    });

    console.log(`✅ Created 2 desk setups`);

    // Link devices to setups using individual creates
    const setupDeviceData = [
        { setupId: setup1.id, deviceId: devices[0].id, note: 'Primary display' },
        { setupId: setup1.id, deviceId: devices[1].id, note: 'Main keyboard' },
        { setupId: setup1.id, deviceId: devices[2].id, note: 'Mouse for precision work' },
        { setupId: setup1.id, deviceId: devices[3].id, note: 'Standing desk frame' },
        { setupId: setup2.id, deviceId: devices[0].id, note: 'Gaming monitor' },
        { setupId: setup2.id, deviceId: devices[4].id, note: 'Thunderbolt dock for Mac' },
        { setupId: setup2.id, deviceId: devices[5].id, note: 'Monitor lighting' },
    ];

    for (const data of setupDeviceData) {
        await prisma.setupDevice.upsert({
            where: {
                setupId_deviceId: {
                    setupId: data.setupId,
                    deviceId: data.deviceId,
                },
            },
            update: {},
            create: data,
        });
    }

    console.log('✅ Linked devices to setups');
    console.log('🎉 Seeding complete!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
