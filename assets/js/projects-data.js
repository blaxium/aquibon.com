/*
=====================================
AQUIBON WEBSITE - PROJECTS DATA
=====================================
Project: Aquibon Water & Solar Solutions
Developer: Blaxium Hub
Author: Brian Guvava
Version: 1.0.0
=====================================
*/

'use strict';

// Project data structure for all 9 projects
const projectsData = [
    {
        id: 'acz-project',
        name: 'ACZ Corporate Water Supply',
        category: 'water commercial',
        location: 'Bulawayo',
        overview: 'Complete water supply system for ACZ Corporate headquarters including borehole drilling, pumping system, and water treatment facility.',
        projectOverview: 'This project involved designing and implementing a comprehensive water supply solution for ACZ Corporate, a major industrial facility in Bulawayo. The system includes a deep borehole, solar-powered pumping system, water treatment facility, and distribution network.',
        results: {
            depth: '85m',
            yield: '2000L/hr', 
            beneficiaries: '150+ employees',
            duration: '18 days'
        },
        images: [
            'assets/images/projects/ACZProject/ACZ1.jpeg',
            'assets/images/projects/ACZProject/ACZ2.jpeg',
            'assets/images/projects/ACZProject/ACZ3.jpeg',
            'assets/images/projects/ACZProject/ACZ4.jpeg'
        ],
        featured: 'assets/images/projects/ACZProject/ACZ1.jpeg',
        whatsappMessage: 'Hi Aquibon, I would like to get a quote for a corporate water supply system similar to your ACZ project. Please contact me with more details.',
        filters: ['water', 'commercial', 'industrial']
    },
    {
        id: 'community-project',
        name: 'Community Water Access Program',
        category: 'water community',
        location: 'Plumtree',
        overview: 'Multi-phase community water project providing clean water access to remote rural communities through strategic borehole placement and solar pumping systems.',
        projectOverview: 'A comprehensive community development initiative focusing on providing sustainable water access to underserved rural communities. The project features multiple boreholes with solar-powered pumping systems and community water points.',
        results: {
            depth: '65m average',
            yield: '1500L/hr',
            beneficiaries: '800+ community members',
            duration: '25 days'
        },
        images: [
            'assets/images/projects/CommunityProject/Community1.jpeg',
            'assets/images/projects/CommunityProject/Community2.jpeg',
            'assets/images/projects/CommunityProject/Community3.jpeg',
            'assets/images/projects/CommunityProject/Community4.jpg'
        ],
        featured: 'assets/images/projects/CommunityProject/Community1.jpeg',
        whatsappMessage: 'Hi Aquibon, I am interested in your community water access programs. Can you provide information about implementing a similar project in our area?',
        filters: ['water', 'community', 'rural']
    },
    {
        id: 'hwange-project',
        name: 'Hwange District Water Initiative',
        category: 'water solar',
        location: 'Hwange District',
        overview: 'Large-scale water supply project for Hwange district communities featuring deep boreholes with advanced solar pumping systems and water storage infrastructure.',
        projectOverview: 'Strategic water development project in Hwange District addressing critical water shortages. The project includes multiple deep boreholes, solar-powered pumping systems, elevated storage tanks, and distribution networks serving several communities.',
        results: {
            depth: '120m',
            yield: '3000L/hr',
            beneficiaries: '1200+ residents',
            duration: '35 days'
        },
        images: [
            'assets/images/projects/HwangeProject/Hwange1.jpeg',
            'assets/images/projects/HwangeProject/Hwange2.jpeg',
            'assets/images/projects/HwangeProject/Hwange3.jpeg',
            'assets/images/projects/HwangeProject/Hwange4.jpeg'
        ],
        featured: 'assets/images/projects/HwangeProject/Hwange1.jpeg',
        whatsappMessage: 'Hello Aquibon, I would like to discuss a district-level water project similar to your Hwange initiative. Please share more details and pricing.',
        filters: ['water', 'solar', 'community', 'large-scale']
    },
    {
        id: 'plumtree-project',
        name: 'Plumtree Schools Water Project',
        category: 'water education',
        location: 'Tsholotsho',
        overview: 'Educational institution water supply system serving multiple schools in Plumtree area with sustainable solar-powered water delivery and storage solutions.',
        projectOverview: 'Comprehensive water infrastructure project serving educational institutions in Plumtree. The project includes borehole drilling, solar pumping systems, water treatment, storage facilities, and distribution networks across multiple school campuses.',
        results: {
            depth: '75m',
            yield: '2500L/hr',
            beneficiaries: '1000+ students & staff',
            duration: '22 days'
        },
        images: [
            'assets/images/projects/PlumtreeProject/Plumtree1.jpeg',
            'assets/images/projects/PlumtreeProject/Plumtree2.jpeg',
            'assets/images/projects/PlumtreeProject/Plumtree3.jpeg',
            'assets/images/projects/PlumtreeProject/Plumtree4.jpeg'
        ],
        featured: 'assets/images/projects/PlumtreeProject/Plumtree1.jpeg',
        whatsappMessage: 'Hi Aquibon, our school needs a water supply system like your Plumtree project. Can you provide a customized quote for our institution?',
        filters: ['water', 'education', 'community']
    },
    {
        id: 'rural-project',
        name: 'Rural Development Water Program',
        category: 'water rural',
        location: 'Multiple Rural Locations',
        overview: 'Widespread rural development initiative providing water access to remote farming communities through sustainable borehole and solar pumping solutions.',
        projectOverview: 'Multi-location rural development project focusing on providing reliable water access to remote farming communities. The initiative includes strategic borehole placement, solar-powered pumping systems, and community-managed water points.',
        results: {
            depth: '55m average',
            yield: '1800L/hr',
            beneficiaries: '600+ rural residents',
            duration: '30 days'
        },
        images: [
            'assets/images/projects/RuralProject/Rural1.jpeg',
            'assets/images/projects/RuralProject/Rural2.jpeg',
            'assets/images/projects/RuralProject/Rural3.jpg',
            'assets/images/projects/RuralProject/Rural4.jpg'
        ],
        featured: 'assets/images/projects/RuralProject/Rural1.jpeg',
        whatsappMessage: 'Hello Aquibon, I represent a rural farming community interested in your water development programs. Please contact us for consultation.',
        filters: ['water', 'rural', 'agriculture', 'community']
    },
    {
        id: 'school-project',
        name: 'Educational Water Infrastructure',
        category: 'water education',
        location: 'Multiple School Locations',
        overview: 'Comprehensive educational facility water infrastructure providing safe drinking water and sanitation facilities for students and staff across multiple schools.',
        projectOverview: 'Large-scale educational water infrastructure project covering multiple schools with complete water supply systems including boreholes, treatment facilities, storage tanks, and distribution networks ensuring safe water access for educational institutions.',
        results: {
            depth: '80m average',
            yield: '2200L/hr',
            beneficiaries: '1500+ students & staff',
            duration: '40 days'
        },
        images: [
            'assets/images/projects/schoolProject/School1.jpg',
            'assets/images/projects/schoolProject/School2.jpg',
            'assets/images/projects/schoolProject/School3.jpg',
            'assets/images/projects/schoolProject/School4.jpg',
            'assets/images/projects/schoolProject/School5.jpg'
        ],
        featured: 'assets/images/projects/schoolProject/School1.jpg',
        whatsappMessage: 'Hi Aquibon, we need a comprehensive water infrastructure solution for our educational institution. Can you provide details based on your school projects?',
        filters: ['water', 'education', 'institutional']
    },
    {
        id: 'thuthukazulu-project',
        name: 'Thuthukazulu Piped Water Scheme',
        category: 'water infrastructure',
        location: 'Thuthukazulu Community',
        overview: 'Advanced piped water distribution system serving Thuthukazulu community with pressurized water delivery, storage facilities, and household connections.',
        projectOverview: 'Sophisticated piped water scheme providing pressurized water distribution to Thuthukazulu community. The project includes source development, pumping stations, elevated storage, pipeline network, and individual household connections with modern water metering systems.',
        results: {
            depth: '95m',
            yield: '4000L/hr',
            beneficiaries: '2000+ residents',
            duration: '45 days'
        },
        images: [
            'assets/images/projects/Thuthukazulu Piped Water Scheme/Thuthukazulu1.jpeg',
            'assets/images/projects/Thuthukazulu Piped Water Scheme/Thuthukazulu2.jpeg',
            'assets/images/projects/Thuthukazulu Piped Water Scheme/Thuthukazulu3.jpeg',
            'assets/images/projects/Thuthukazulu Piped Water Scheme/Thuthukazulu4.jpeg'
        ],
        featured: 'assets/images/projects/Thuthukazulu Piped Water Scheme/Thuthukazulu1.jpeg',
        whatsappMessage: 'Hello Aquibon, our community is interested in a piped water scheme similar to Thuthukazulu. Please provide consultation and quotation details.',
        filters: ['water', 'infrastructure', 'community', 'piped-system']
    },
    {
        id: 'tsholotshoctdo-project',
        name: 'Tsholotsho CTDO Water Project',
        category: 'water development',
        location: 'Tsholotsho District',
        overview: 'Community development water project in partnership with Tsholotsho CTDO providing sustainable water access through modern borehole and pumping systems.',
        projectOverview: 'Partnership project with Tsholotsho Community Trust Development Organization focusing on sustainable water development. The project includes strategic borehole placement, solar pumping systems, community water points, and capacity building for local management.',
        results: {
            depth: '105m',
            yield: '2800L/hr',
            beneficiaries: '900+ community members',
            duration: '28 days'
        },
        images: [
            'assets/images/projects/TsholotshoCTDO/TsholotshoCTDO1.jpg',
            'assets/images/projects/TsholotshoCTDO/TsholotshoCTDO2.jpg',
            'assets/images/projects/TsholotshoCTDO/TsholotshoCTDO3.jpg',
            'assets/images/projects/TsholotshoCTDO/TsholotshoCTDO4.jpg'
        ],
        featured: 'assets/images/projects/TsholotshoCTDO/TsholotshoCTDO1.jpg',
        whatsappMessage: 'Hi Aquibon, our development organization is interested in partnering for a community water project like the Tsholotsho CTDO initiative. Please contact us.',
        filters: ['water', 'development', 'community', 'partnership']
    },
    {
        id: 'worldvision-project',
        name: 'World Vision Partnership Project',
        category: 'water humanitarian',
        location: 'Multiple Locations',
        overview: 'International partnership project with World Vision providing emergency and sustainable water access solutions to vulnerable communities across Zimbabwe.',
        projectOverview: 'Large-scale humanitarian water project in partnership with World Vision Zimbabwe addressing critical water needs in vulnerable communities. The project includes emergency water provision, sustainable borehole development, solar pumping systems, and community training programs.',
        results: {
            depth: '90m average',
            yield: '3500L/hr',
            beneficiaries: '2500+ vulnerable individuals',
            duration: '50 days'
        },
        images: [
            'assets/images/projects/WorldVisionProject/WorldVision1.jpg',
            'assets/images/projects/WorldVisionProject/WorldVision2.jpg',
            'assets/images/projects/WorldVisionProject/WorldVision3.jpg',
            'assets/images/projects/WorldVisionProject/WorldVision4.jpg'
        ],
        featured: 'assets/images/projects/WorldVisionProject/WorldVision1.jpg',
        whatsappMessage: 'Hello Aquibon, our humanitarian organization is interested in partnering for water projects similar to your World Vision initiative. Please share partnership details.',
        filters: ['water', 'humanitarian', 'partnership', 'large-scale']
    }
];

// Project categories for filtering
const projectCategories = [
    { id: 'all', name: 'All Projects', count: 9 },
    { id: 'water', name: 'Water Solutions', count: 9 },
    { id: 'community', name: 'Community Projects', count: 6 },
    { id: 'education', name: 'Educational Facilities', count: 2 },
    { id: 'commercial', name: 'Commercial Projects', count: 1 },
    { id: 'infrastructure', name: 'Infrastructure', count: 1 },
    { id: 'humanitarian', name: 'Humanitarian', count: 1 },
    { id: 'partnership', name: 'Partnerships', count: 2 }
];

// Contact information
const contactInfo = {
    phone: '+263773764844',
    whatsappBase: 'https://wa.me/263773764844?text='
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { projectsData, projectCategories, contactInfo };
}
