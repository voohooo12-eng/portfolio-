import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { Link } from "@tanstack/react-router";
import * as THREE from "three";
import gsap from "gsap";
import { EffectComposer, EffectPass, RenderPass, BloomEffect } from "postprocessing";

function BuildUpScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f0f13);
    scene.fog = new THREE.Fog(0x0f0f13, 35, 120);

    const camera = new THREE.PerspectiveCamera(42, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(4.8, 3.2, 7.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xf5e6d3, 0.52));

    const warmKey = new THREE.DirectionalLight(0xf8d486, 1.35);
    warmKey.position.set(3.5, 5.2, 4.0);
    scene.add(warmKey);

    const coolFill = new THREE.DirectionalLight(0xb2b6bf, 0.46);
    coolFill.position.set(-3.0, 3.8, 2.0);
    scene.add(coolFill);

    const windowGlow = new THREE.PointLight(0xd6d8dc, 0.34, 15);
    windowGlow.position.set(6.0, 3.2, -3.0);
    scene.add(windowGlow);

    const rimLight = new THREE.DirectionalLight(0xd4a574, 0.52);
    rimLight.position.set(-4.0, 2.5, -4.5);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(0xf5d5a8, 0.35, 10);
    accentLight.position.set(0, 0.15, 0);
    scene.add(accentLight);

    const room = new THREE.Group();
    scene.add(room);

    // Wood Floor
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(14, 0.15, 14),
      new THREE.MeshStandardMaterial({ color: 0x4a3420, roughness: 0.35, metalness: 0.05 }),
    );
    floor.position.y = 0;
    room.add(floor);

    // Wall - back
    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(12, 8, 0.1),
      new THREE.MeshStandardMaterial({ color: 0x1f1f1f, roughness: 0.72, metalness: 0 }),
    );
    backWall.position.set(0, 4, -6);
    room.add(backWall);

    // Wall - left
    const leftWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 8, 14),
      new THREE.MeshStandardMaterial({ color: 0x252525, roughness: 0.65, metalness: 0 }),
    );
    leftWall.position.set(-6, 4, 0);
    room.add(leftWall);

    // Baseboards
    const baseboardBack = new THREE.Mesh(
      new THREE.BoxGeometry(12, 0.2, 0.1),
      new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.6, metalness: 0.05 }),
    );
    baseboardBack.position.set(0, 0.1, -5.95);
    room.add(baseboardBack);

    const baseboardLeft = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.2, 14),
      new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.6, metalness: 0.05 }),
    );
    baseboardLeft.position.set(-5.95, 0.1, 0);
    room.add(baseboardLeft);

    // Ceiling molding
    const ceilingMolding = new THREE.Mesh(
      new THREE.BoxGeometry(12, 0.12, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x2d2d2d, roughness: 0.55, metalness: 0.1 }),
    );
    ceilingMolding.position.set(0, 7.88, -5.92);
    room.add(ceilingMolding);

    // Rug with subtle pattern effect
    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 0.02, 2.8),
      new THREE.MeshStandardMaterial({ color: 0x6b5a48, roughness: 0.48, metalness: 0.02 }),
    );
    rug.position.set(0.2, 0.08, 1.2);
    room.add(rug);

    // Rug edge accent
    const rugEdge = new THREE.Mesh(
      new THREE.BoxGeometry(4.0, 0.015, 3.0),
      new THREE.MeshStandardMaterial({ color: 0x7d6a56, roughness: 0.5, metalness: 0.05 }),
    );
    rugEdge.position.set(0.2, 0.082, 1.2);
    room.add(rugEdge);

    // Rug border pattern
    const rugBorder1 = new THREE.Mesh(
      new THREE.BoxGeometry(3.9, 0.018, 0.15),
      new THREE.MeshStandardMaterial({ color: 0x5a4a38, roughness: 0.52, metalness: 0.03 }),
    );
    rugBorder1.position.set(0.2, 0.084, 2.55);
    room.add(rugBorder1);

    const rugBorder2 = new THREE.Mesh(
      new THREE.BoxGeometry(3.9, 0.018, 0.15),
      new THREE.MeshStandardMaterial({ color: 0x5a4a38, roughness: 0.52, metalness: 0.03 }),
    );
    rugBorder2.position.set(0.2, 0.084, -0.15);
    room.add(rugBorder2);

    // SOFA - More detailed with cushions
    const sofaBase = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.55, 0.95),
      new THREE.MeshStandardMaterial({ color: 0x4a3a2a, roughness: 0.42, metalness: 0.1 }),
    );
    sofaBase.position.set(0, 0.3, 1.2);
    room.add(sofaBase);

    // Sofa cushion tops (3 sections)
    const sofaCushion1 = new THREE.Mesh(
      new THREE.BoxGeometry(1.0, 0.35, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x5a4a3a, roughness: 0.48, metalness: 0.08 }),
    );
    sofaCushion1.position.set(-0.95, 0.85, 1.15);
    sofaCushion1.scale.y = 1.1;
    room.add(sofaCushion1);

    const sofaCushion2 = new THREE.Mesh(
      new THREE.BoxGeometry(1.0, 0.38, 0.88),
      new THREE.MeshStandardMaterial({ color: 0x5a4a3a, roughness: 0.48, metalness: 0.08 }),
    );
    sofaCushion2.position.set(0.0, 0.88, 1.18);
    sofaCushion2.scale.y = 1.15;
    room.add(sofaCushion2);

    const sofaCushion3 = new THREE.Mesh(
      new THREE.BoxGeometry(1.0, 0.35, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x5a4a3a, roughness: 0.48, metalness: 0.08 }),
    );
    sofaCushion3.position.set(0.95, 0.85, 1.15);
    sofaCushion3.scale.y = 1.1;
    room.add(sofaCushion3);

    const sofaBack = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 1.1, 0.35),
      new THREE.MeshStandardMaterial({ color: 0x3d3228, roughness: 0.52, metalness: 0.06 }),
    );
    sofaBack.position.set(0, 1.22, 0.7);
    sofaBack.scale.x = 1.02;
    room.add(sofaBack);

    // Sofa arms - more detailed
    const sofaArmL = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.95, 0.95),
      new THREE.MeshStandardMaterial({ color: 0x4a3a2a, roughness: 0.45, metalness: 0.08 }),
    );
    sofaArmL.position.set(-1.72, 0.78, 1.2);
    room.add(sofaArmL);

    const sofaArmLTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.15, 0.92),
      new THREE.MeshStandardMaterial({ color: 0x5a4a3a, roughness: 0.42, metalness: 0.12 }),
    );
    sofaArmLTop.position.set(-1.72, 1.38, 1.2);
    room.add(sofaArmLTop);

    const sofaArmR = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.95, 0.95),
      new THREE.MeshStandardMaterial({ color: 0x4a3a2a, roughness: 0.45, metalness: 0.08 }),
    );
    sofaArmR.position.set(1.72, 0.78, 1.2);
    room.add(sofaArmR);

    const sofaArmRTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.15, 0.92),
      new THREE.MeshStandardMaterial({ color: 0x5a4a3a, roughness: 0.42, metalness: 0.12 }),
    );
    sofaArmRTop.position.set(1.72, 1.38, 1.2);
    room.add(sofaArmRTop);

    // COFFEE TABLE - More sophisticated
    const tableTop = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 0.08, 1.0),
      new THREE.MeshPhysicalMaterial({
        color: 0xd4a574,
        roughness: 0.25,
        metalness: 0.75,
        reflectivity: 0.8,
        clearcoat: 0.3,
      }),
    );
    tableTop.position.set(0.5, 0.58, 0.0);
    room.add(tableTop);

    // Table frame/edge
    const tableFrameL = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 0.08, 0.98),
      new THREE.MeshPhysicalMaterial({
        color: 0x8b7355,
        roughness: 0.3,
        metalness: 0.8,
        reflectivity: 0.82,
      }),
    );
    tableFrameL.position.set(-0.43, 0.54, 0.0);
    room.add(tableFrameL);

    const tableFrameR = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 0.08, 0.98),
      new THREE.MeshPhysicalMaterial({
        color: 0x8b7355,
        roughness: 0.3,
        metalness: 0.8,
        reflectivity: 0.82,
      }),
    );
    tableFrameR.position.set(1.43, 0.54, 0.0);
    room.add(tableFrameR);

    // Table legs - angled tapered
    const tableLegFL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.05, 0.56, 8),
      new THREE.MeshPhysicalMaterial({
        color: 0x8b7355,
        roughness: 0.28,
        metalness: 0.85,
        reflectivity: 0.85,
      }),
    );
    tableLegFL.position.set(-0.4, 0.3, -0.35);
    room.add(tableLegFL);

    const tableLegFR = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.05, 0.56, 8),
      new THREE.MeshPhysicalMaterial({
        color: 0x8b7355,
        roughness: 0.28,
        metalness: 0.85,
        reflectivity: 0.85,
      }),
    );
    tableLegFR.position.set(1.45, 0.3, -0.35);
    room.add(tableLegFR);

    const tableLegBL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.05, 0.56, 8),
      new THREE.MeshPhysicalMaterial({
        color: 0x8b7355,
        roughness: 0.28,
        metalness: 0.85,
        reflectivity: 0.85,
      }),
    );
    tableLegBL.position.set(-0.4, 0.3, 0.35);
    room.add(tableLegBL);

    const tableLegBR = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.05, 0.56, 8),
      new THREE.MeshPhysicalMaterial({
        color: 0x8b7355,
        roughness: 0.28,
        metalness: 0.85,
        reflectivity: 0.85,
      }),
    );
    tableLegBR.position.set(1.45, 0.3, 0.35);
    room.add(tableLegBR);

    // WALL ART FRAME 1 - Enhanced
    const frameOuter = new THREE.Mesh(
      new THREE.BoxGeometry(1.65, 1.25, 0.1),
      new THREE.MeshStandardMaterial({
        color: 0x1a1410,
        roughness: 0.58,
        metalness: 0.2,
        emissive: 0x0a0a08,
        emissiveIntensity: 0.06,
      }),
    );
    frameOuter.position.set(-3.8, 3.2, -5.92);
    room.add(frameOuter);

    const frameInner = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 1.05, 0.06),
      new THREE.MeshPhysicalMaterial({
        color: 0xd4a574,
        roughness: 0.25,
        metalness: 0.4,
        emissive: 0xa8824a,
        emissiveIntensity: 0.12,
        clearcoat: 0.3,
      }),
    );
    frameInner.position.set(-3.8, 3.2, -5.88);
    room.add(frameInner);

    // ADDITIONAL WALL ART - RIGHT - Enhanced
    const frameOuter2 = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 1.45, 0.1),
      new THREE.MeshStandardMaterial({
        color: 0x1a1410,
        roughness: 0.58,
        metalness: 0.2,
        emissive: 0x0a0a08,
        emissiveIntensity: 0.06,
      }),
    );
    frameOuter2.position.set(3.2, 3.0, -5.92);
    room.add(frameOuter2);

    const frameInner2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.88, 1.25, 0.06),
      new THREE.MeshPhysicalMaterial({
        color: 0xd4a574,
        roughness: 0.25,
        metalness: 0.4,
        emissive: 0xa8824a,
        emissiveIntensity: 0.11,
        clearcoat: 0.3,
      }),
    );
    frameInner2.position.set(3.2, 3.0, -5.88);
    room.add(frameInner2);

    // POTTED PLANT 1 - More detailed
    const plantPot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.32, 0.45, 20),
      new THREE.MeshStandardMaterial({ color: 0x8b7355, roughness: 0.55, metalness: 0.08 }),
    );
    plantPot.position.set(-4.5, 0.24, 2.0);
    room.add(plantPot);

    const plantPotRim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.3, 0.08, 20),
      new THREE.MeshStandardMaterial({ color: 0x9d8568, roughness: 0.48, metalness: 0.12 }),
    );
    plantPotRim.position.set(-4.5, 0.49, 2.0);
    room.add(plantPotRim);

    // Plant foliage - multiple leaves for detail
    const plantFoliage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.42, 4),
      new THREE.MeshStandardMaterial({ color: 0x4a6b3a, roughness: 0.62, metalness: 0 }),
    );
    plantFoliage.position.set(-4.5, 1.05, 2.0);
    room.add(plantFoliage);

    const leafCluster1 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.18, 3),
      new THREE.MeshStandardMaterial({ color: 0x5a7b4a, roughness: 0.65, metalness: 0.02 }),
    );
    leafCluster1.position.set(-4.8, 1.35, 1.85);
    room.add(leafCluster1);

    const leafCluster2 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.16, 3),
      new THREE.MeshStandardMaterial({ color: 0x4a6b3a, roughness: 0.63, metalness: 0 }),
    );
    leafCluster2.position.set(-4.2, 1.4, 2.15);
    room.add(leafCluster2);

    // POTTED PLANT 2 - Right corner (distinct style)
    const plantPot2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.26, 0.35, 20),
      new THREE.MeshStandardMaterial({ color: 0xb5956b, roughness: 0.62, metalness: 0.05 }),
    );
    plantPot2.position.set(4.5, 0.18, 2.0);
    room.add(plantPot2);

    const plantPotRim2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.24, 0.06, 20),
      new THREE.MeshStandardMaterial({ color: 0xc7a87f, roughness: 0.55, metalness: 0.1 }),
    );
    plantPotRim2.position.set(4.5, 0.41, 2.0);
    room.add(plantPotRim2);

    const plantFoliage2 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.35, 4),
      new THREE.MeshStandardMaterial({ color: 0x5a7d4a, roughness: 0.6, metalness: 0.02 }),
    );
    plantFoliage2.position.set(4.5, 0.88, 2.0);
    room.add(plantFoliage2);

    const leafCluster3 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.14, 3),
      new THREE.MeshStandardMaterial({ color: 0x6a8d5a, roughness: 0.64, metalness: 0 }),
    );
    leafCluster3.position.set(4.75, 1.15, 1.9);
    room.add(leafCluster3);

    // LEFT SIDE ENHANCEMENTS
    // Floor lamp - left back corner
    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.25, 0.1, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0x1a1a1a,
        roughness: 0.2,
        metalness: 0.85,
        reflectivity: 0.88,
      }),
    );
    lampBase.position.set(-5.0, 0.05, 3.5);
    room.add(lampBase);

    const lampRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 2.2, 12),
      new THREE.MeshPhysicalMaterial({
        color: 0x0a0a0a,
        roughness: 0.15,
        metalness: 0.92,
        reflectivity: 0.92,
      }),
    );
    lampRod.position.set(-5.0, 1.2, 3.5);
    room.add(lampRod);

    const lampArmBend1 = new THREE.Mesh(
      new THREE.SphereGeometry(0.05, 8, 8),
      new THREE.MeshPhysicalMaterial({
        color: 0x1a1a1a,
        roughness: 0.18,
        metalness: 0.88,
      }),
    );
    lampArmBend1.position.set(-4.0, 2.15, 3.5);
    room.add(lampArmBend1);

    const lampArm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 1.2, 12),
      new THREE.MeshPhysicalMaterial({
        color: 0x0a0a0a,
        roughness: 0.15,
        metalness: 0.92,
        reflectivity: 0.92,
      }),
    );
    lampArm.rotation.z = 0.5;
    lampArm.position.set(-3.4, 2.6, 3.5);
    room.add(lampArm);

    const lampShade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.28, 0.35, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0xf5e6d3,
        roughness: 0.35,
        metalness: 0.1,
        emissive: 0xf8d486,
        emissiveIntensity: 0.48,
        clearcoat: 0.3,
      }),
    );
    lampShade.position.set(-2.6, 3.15, 3.5);
    room.add(lampShade);

    const lampLight = new THREE.PointLight(0xf8d486, 0.85, 12);
    lampLight.position.set(-2.6, 3.35, 3.5);
    room.add(lampLight);

    // Left back console table
    const consoleTableLeft = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.08, 0.5),
      new THREE.MeshPhysicalMaterial({
        color: 0x6b5a48,
        roughness: 0.32,
        metalness: 0.22,
        emissive: 0x4a3a28,
        emissiveIntensity: 0.08,
      }),
    );
    consoleTableLeft.position.set(-4.2, 0.6, -5.5);
    room.add(consoleTableLeft);

    const consoleTableLeftLeg1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.035, 0.58, 8),
      new THREE.MeshStandardMaterial({
        color: 0x2d2620,
        roughness: 0.32,
        metalness: 0.22,
      }),
    );
    consoleTableLeftLeg1.position.set(-3.6, 0.3, -5.6);
    room.add(consoleTableLeftLeg1);

    const consoleTableLeftLeg2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.035, 0.58, 8),
      new THREE.MeshStandardMaterial({
        color: 0x2d2620,
        roughness: 0.32,
        metalness: 0.22,
      }),
    );
    consoleTableLeftLeg2.position.set(-4.8, 0.3, -5.6);
    room.add(consoleTableLeftLeg2);

    // Console decorative items
    const consoleDecor1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.3, 0.2),
      new THREE.MeshPhysicalMaterial({
        color: 0xb8956a,
        roughness: 0.45,
        metalness: 0.18,
        emissive: 0x8b7555,
        emissiveIntensity: 0.09,
      }),
    );
    consoleDecor1.position.set(-3.8, 0.75, -5.5);
    room.add(consoleDecor1);

    const consoleDecor2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 16, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0xa8a899,
        roughness: 0.38,
        metalness: 0.4,
        reflectivity: 0.6,
      }),
    );
    consoleDecor2.position.set(-4.4, 0.79, -5.5);
    room.add(consoleDecor2);

    // Additional tall plant - left corner
    const tallPlantPot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.4, 0.5, 20),
      new THREE.MeshStandardMaterial({
        color: 0x9d8568,
        roughness: 0.58,
        metalness: 0.08,
      }),
    );
    tallPlantPot.position.set(-5.2, 0.25, 0.8);
    room.add(tallPlantPot);

    const tallPlantFoliage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.55, 4),
      new THREE.MeshStandardMaterial({
        color: 0x3d5a2f,
        roughness: 0.65,
        metalness: 0,
      }),
    );
    tallPlantFoliage.position.set(-5.2, 1.35, 0.8);
    room.add(tallPlantFoliage);

    // Left wall art - additional frames
    const wallArtL1Frame = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 1.1, 0.08),
      new THREE.MeshStandardMaterial({
        color: 0x1a1410,
        roughness: 0.58,
        metalness: 0.18,
      }),
    );
    wallArtL1Frame.position.set(-5.8, 2.8, -5.92);
    room.add(wallArtL1Frame);

    const wallArtL1Canvas = new THREE.Mesh(
      new THREE.BoxGeometry(0.78, 0.95, 0.05),
      new THREE.MeshPhysicalMaterial({
        color: 0xd4a574,
        roughness: 0.28,
        metalness: 0.35,
        emissive: 0xa8824a,
        emissiveIntensity: 0.1,
        clearcoat: 0.2,
      }),
    );
    wallArtL1Canvas.position.set(-5.8, 2.8, -5.88);
    room.add(wallArtL1Canvas);

    // Left wall art - hanging sculpture
    const wallSculptureL = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.25, 2),
      new THREE.MeshPhysicalMaterial({
        color: 0x8b7a6e,
        roughness: 0.3,
        metalness: 0.6,
        reflectivity: 0.75,
        emissive: 0x6b5a50,
        emissiveIntensity: 0.08,
      }),
    );
    wallSculptureL.position.set(-2.5, 3.5, -5.92);
    room.add(wallSculptureL);

    // Left decorative pillar
    const pillarL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.18, 1.2, 12),
      new THREE.MeshStandardMaterial({
        color: 0x4a4a4a,
        roughness: 0.55,
        metalness: 0.12,
      }),
    );
    pillarL.position.set(-5.5, 0.85, 1.2);
    room.add(pillarL);

    const pillarCapL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.15, 0.15, 12),
      new THREE.MeshStandardMaterial({
        color: 0x3a3a3a,
        roughness: 0.48,
        metalness: 0.18,
      }),
    );
    pillarCapL.position.set(-5.5, 1.5, 1.2);
    room.add(pillarCapL);

    // Left decorative niche corner
    const nicheBack = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 1.8, 0.08),
      new THREE.MeshStandardMaterial({
        color: 0x2a2a28,
        roughness: 0.65,
        metalness: 0.05,
      }),
    );
    nicheBack.position.set(-5.9, 1.2, -5.92);
    room.add(nicheBack);

    const nicheShelf = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.06, 0.3),
      new THREE.MeshStandardMaterial({
        color: 0x4a3a2a,
        roughness: 0.42,
        metalness: 0.12,
      }),
    );
    nicheShelf.position.set(-5.9, 1.5, -5.7);
    room.add(nicheShelf);

    const nicheDecor1 = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 16, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0xc9a964,
        roughness: 0.32,
        metalness: 0.32,
        emissive: 0x9d7f50,
        emissiveIntensity: 0.08,
      }),
    );
    nicheDecor1.position.set(-5.6, 1.62, -5.65);
    room.add(nicheDecor1);

    const nicheDecor2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.1, 0.22, 12),
      new THREE.MeshStandardMaterial({
        color: 0xb8956a,
        roughness: 0.48,
        metalness: 0.15,
      }),
    );
    nicheDecor2.position.set(-6.2, 1.65, -5.68);
    room.add(nicheDecor2);

    // PENDANT LIGHT 1 - More ornate
    const pendantRod1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 1.4, 12),
      new THREE.MeshPhysicalMaterial({
        color: 0x1a1a1a,
        roughness: 0.15,
        metalness: 0.95,
        reflectivity: 0.95,
      }),
    );
    pendantRod1.position.set(-1.0, 3.3, 1.0);
    room.add(pendantRod1);

    const pendantCap1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.08, 0.1, 12),
      new THREE.MeshPhysicalMaterial({
        color: 0x0a0a0a,
        roughness: 0.1,
        metalness: 0.98,
        reflectivity: 0.98,
      }),
    );
    pendantCap1.position.set(-1.0, 3.65, 1.0);
    room.add(pendantCap1);

    const pendantShade1 = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.48, 20),
      new THREE.MeshPhysicalMaterial({
        color: 0xf5e6d3,
        roughness: 0.32,
        metalness: 0.15,
        emissive: 0xf8d486,
        emissiveIntensity: 0.55,
        clearcoat: 0.4,
      }),
    );
    pendantShade1.position.set(-1.0, 2.42, 1.0);
    room.add(pendantShade1);

    const pendantLight1 = new THREE.PointLight(0xf8d486, 1.4, 12);
    pendantLight1.position.set(-1.0, 2.1, 1.0);
    room.add(pendantLight1);

    // PENDANT LIGHT 2 - More ornate
    const pendantRod2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 1.4, 12),
      new THREE.MeshPhysicalMaterial({
        color: 0x1a1a1a,
        roughness: 0.15,
        metalness: 0.95,
        reflectivity: 0.95,
      }),
    );
    pendantRod2.position.set(2.0, 3.3, 1.5);
    room.add(pendantRod2);

    const pendantCap2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.08, 0.1, 12),
      new THREE.MeshPhysicalMaterial({
        color: 0x0a0a0a,
        roughness: 0.1,
        metalness: 0.98,
        reflectivity: 0.98,
      }),
    );
    pendantCap2.position.set(2.0, 3.65, 1.5);
    room.add(pendantCap2);

    const pendantShade2 = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.48, 20),
      new THREE.MeshPhysicalMaterial({
        color: 0xf5e6d3,
        roughness: 0.32,
        metalness: 0.15,
        emissive: 0xf8d486,
        emissiveIntensity: 0.55,
        clearcoat: 0.4,
      }),
    );
    pendantShade2.position.set(2.0, 2.42, 1.5);
    room.add(pendantShade2);

    const pendantLight2 = new THREE.PointLight(0xf8d486, 1.4, 12);
    pendantLight2.position.set(2.0, 2.1, 1.5);
    room.add(pendantLight2);

    // SIDE TABLE LEFT - Enhanced
    const sideTableTopL = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.05, 0.62),
      new THREE.MeshPhysicalMaterial({
        color: 0x6b5a48,
        roughness: 0.35,
        metalness: 0.2,
        emissive: 0x4a3a28,
        emissiveIntensity: 0.08,
      }),
    );
    sideTableTopL.position.set(-2.0, 0.68, 1.5);
    room.add(sideTableTopL);

    const sideTableLegL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.045, 0.64, 8),
      new THREE.MeshPhysicalMaterial({
        color: 0x2d2620,
        roughness: 0.3,
        metalness: 0.25,
      }),
    );
    sideTableLegL.position.set(-2.0, 0.34, 1.5);
    room.add(sideTableLegL);

    // Decorative item on left side table
    const sideTableDecor1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.14, 0.18, 12),
      new THREE.MeshPhysicalMaterial({
        color: 0xb8956a,
        roughness: 0.42,
        metalness: 0.2,
        emissive: 0x8b7555,
        emissiveIntensity: 0.1,
      }),
    );
    sideTableDecor1.position.set(-2.0, 0.77, 1.5);
    room.add(sideTableDecor1);

    // SIDE TABLE RIGHT - Enhanced
    const sideTableTopR = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.05, 0.62),
      new THREE.MeshPhysicalMaterial({
        color: 0x6b5a48,
        roughness: 0.35,
        metalness: 0.2,
        emissive: 0x4a3a28,
        emissiveIntensity: 0.08,
      }),
    );
    sideTableTopR.position.set(2.8, 0.68, 1.8);
    room.add(sideTableTopR);

    const sideTableLegR = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.045, 0.64, 8),
      new THREE.MeshPhysicalMaterial({
        color: 0x2d2620,
        roughness: 0.3,
        metalness: 0.25,
      }),
    );
    sideTableLegR.position.set(2.8, 0.34, 1.8);
    room.add(sideTableLegR);

    // Decorative item on right side table
    const sideTableDecor2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.13, 0.16, 12),
      new THREE.MeshPhysicalMaterial({
        color: 0xa8896b,
        roughness: 0.44,
        metalness: 0.18,
        emissive: 0x7d6a50,
        emissiveIntensity: 0.09,
      }),
    );
    sideTableDecor2.position.set(2.8, 0.76, 1.8);
    room.add(sideTableDecor2);

    // THROW PILLOWS - More detailed geometry
    const pillow1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.32, 0.5, 16),
      new THREE.MeshStandardMaterial({
        color: 0x8b6f47,
        roughness: 0.58,
        metalness: 0.02,
        emissive: 0x6b4f27,
        emissiveIntensity: 0.15,
      }),
    );
    pillow1.rotation.z = 0.3;
    pillow1.position.set(-1.2, 1.15, 1.3);
    room.add(pillow1);

    const pillow2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.32, 0.5, 16),
      new THREE.MeshStandardMaterial({
        color: 0xd4a574,
        roughness: 0.52,
        metalness: 0.1,
        emissive: 0xb48a50,
        emissiveIntensity: 0.18,
      }),
    );
    pillow2.rotation.z = -0.25;
    pillow2.position.set(1.2, 1.15, 1.3);
    room.add(pillow2);

    // Additional decorative pillow
    const pillow3 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.28, 0.38, 16),
      new THREE.MeshStandardMaterial({
        color: 0x6b5a47,
        roughness: 0.6,
        metalness: 0.05,
      }),
    );
    pillow3.rotation.z = 0.15;
    pillow3.position.set(0.0, 1.05, 1.5);
    room.add(pillow3);

    // BOOKSHELF - Enhanced
    const shelfBackL = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 2.2, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x4a3a2a, roughness: 0.48, metalness: 0.08 }),
    );
    shelfBackL.position.set(-4.2, 1.2, -5.88);
    room.add(shelfBackL);

    const shelfShelf1L = new THREE.Mesh(
      new THREE.BoxGeometry(1.95, 0.1, 0.35),
      new THREE.MeshStandardMaterial({ color: 0x5a4a38, roughness: 0.4, metalness: 0.12 }),
    );
    shelfShelf1L.position.set(-4.2, 2.0, -5.76);
    room.add(shelfShelf1L);

    const shelfShelf2L = new THREE.Mesh(
      new THREE.BoxGeometry(1.95, 0.1, 0.35),
      new THREE.MeshStandardMaterial({ color: 0x5a4a38, roughness: 0.4, metalness: 0.12 }),
    );
    shelfShelf2L.position.set(-4.2, 1.2, -5.76);
    room.add(shelfShelf2L);

    const shelfShelf3L = new THREE.Mesh(
      new THREE.BoxGeometry(1.95, 0.1, 0.35),
      new THREE.MeshStandardMaterial({ color: 0x5a4a38, roughness: 0.4, metalness: 0.12 }),
    );
    shelfShelf3L.position.set(-4.2, 0.4, -5.76);
    room.add(shelfShelf3L);

    // BOOKS on shelf - more variety and detail
    const book1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.32, 0.13),
      new THREE.MeshStandardMaterial({
        color: 0xb8644a,
        roughness: 0.52,
        metalness: 0.02,
        emissive: 0x8b4a2a,
        emissiveIntensity: 0.1,
      }),
    );
    book1.position.set(-3.6, 2.1, -5.68);
    room.add(book1);

    const book2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.3, 0.13),
      new THREE.MeshStandardMaterial({
        color: 0x8b4513,
        roughness: 0.54,
        metalness: 0.01,
        emissive: 0x6b2f0a,
        emissiveIntensity: 0.08,
      }),
    );
    book2.position.set(-3.3, 2.12, -5.69);
    room.add(book2);

    const book3 = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 0.34, 0.13),
      new THREE.MeshStandardMaterial({
        color: 0x6b5a47,
        roughness: 0.5,
        metalness: 0.03,
        emissive: 0x4b3a27,
        emissiveIntensity: 0.09,
      }),
    );
    book3.position.set(-3.0, 2.08, -5.67);
    room.add(book3);

    // More books on different shelves
    const book4 = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.28, 0.13),
      new THREE.MeshStandardMaterial({ color: 0x7d4a1f, roughness: 0.52, metalness: 0.02 }),
    );
    book4.position.set(-3.8, 1.3, -5.69);
    room.add(book4);

    const book5 = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.26, 0.13),
      new THREE.MeshStandardMaterial({ color: 0x9d6b2b, roughness: 0.5, metalness: 0.04 }),
    );
    book5.position.set(-3.4, 1.28, -5.68);
    room.add(book5);

    const book6 = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 0.3, 0.13),
      new THREE.MeshStandardMaterial({ color: 0x5a4a38, roughness: 0.55, metalness: 0.01 }),
    );
    book6.position.set(-2.95, 1.32, -5.69);
    room.add(book6);

    // MIRROR - Enhanced with realistic glass
    const mirrorFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 1.9, 0.12),
      new THREE.MeshStandardMaterial({
        color: 0x1a1410,
        roughness: 0.52,
        metalness: 0.3,
        emissive: 0x0a0a08,
        emissiveIntensity: 0.08,
      }),
    );
    mirrorFrame.position.set(4.8, 2.2, -5.92);
    room.add(mirrorFrame);

    const mirrorFrameInner = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 1.78, 0.08),
      new THREE.MeshStandardMaterial({
        color: 0x2a2a28,
        roughness: 0.6,
        metalness: 0.15,
      }),
    );
    mirrorFrameInner.position.set(4.8, 2.2, -5.9);
    room.add(mirrorFrameInner);

    const mirrorGlass = new THREE.Mesh(
      new THREE.BoxGeometry(1.12, 1.72, 0.05),
      new THREE.MeshPhysicalMaterial({
        color: 0xdce8f8,
        roughness: 0.04,
        metalness: 0.8,
        reflectivity: 0.98,
        emissive: 0xc0d8f0,
        emissiveIntensity: 0.12,
        clearcoat: 0.7,
        clearcoatRoughness: 0.01,
      }),
    );
    mirrorGlass.position.set(4.8, 2.2, -5.85);
    room.add(mirrorGlass);

    // DECORATIVE ITEMS ON COFFEE TABLE
    const candleWax = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.088, 0.22, 16),
      new THREE.MeshStandardMaterial({
        color: 0xf5e6d3,
        roughness: 0.38,
        metalness: 0.02,
        emissive: 0xf8d486,
        emissiveIntensity: 0.4,
      }),
    );
    candleWax.position.set(0.2, 0.66, 0.1);
    room.add(candleWax);

    const candleBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.08, 16),
      new THREE.MeshStandardMaterial({
        color: 0xd4a574,
        roughness: 0.35,
        metalness: 0.3,
      }),
    );
    candleBase.position.set(0.2, 0.56, 0.1);
    room.add(candleBase);

    const candleFlame = new THREE.Mesh(
      new THREE.ConeGeometry(0.052, 0.18, 16),
      new THREE.MeshStandardMaterial({
        color: 0xffd700,
        emissive: 0xffaa00,
        emissiveIntensity: 0.9,
      }),
    );
    candleFlame.position.set(0.2, 0.84, 0.1);
    room.add(candleFlame);

    // Decorative vase
    const vaseBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.16, 0.25, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0xc0a080,
        roughness: 0.35,
        metalness: 0.3,
        emissive: 0x8b6f47,
        emissiveIntensity: 0.1,
        clearcoat: 0.5,
      }),
    );
    vaseBody.position.set(-0.3, 0.68, 0.25);
    room.add(vaseBody);

    const vaseNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.1, 0.12, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0xc0a080,
        roughness: 0.32,
        metalness: 0.35,
        clearcoat: 0.55,
      }),
    );
    vaseNeck.position.set(-0.3, 0.86, 0.25);
    room.add(vaseNeck);

    // Coffee table book stack
    const tableBook1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.08, 0.38),
      new THREE.MeshStandardMaterial({ color: 0x6b5a47, roughness: 0.52, metalness: 0.05 }),
    );
    tableBook1.position.set(1.0, 0.64, -0.2);
    room.add(tableBook1);

    const tableBook2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.07, 0.36),
      new THREE.MeshStandardMaterial({ color: 0x8b7a67, roughness: 0.54, metalness: 0.04 }),
    );
    tableBook2.position.set(1.02, 0.74, -0.18);
    room.add(tableBook2);

    // Decorative ceramic bowl
    const ceramicBowl = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.16, 4),
      new THREE.MeshPhysicalMaterial({
        color: 0xd4a574,
        roughness: 0.4,
        metalness: 0.18,
        emissive: 0xa8824a,
        emissiveIntensity: 0.1,
        clearcoat: 0.2,
      }),
    );
    ceramicBowl.position.set(0.8, 0.68, 0.0);
    room.add(ceramicBowl);

    // Decorative metallic object on table
    const metalDecor = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.1, 1),
      new THREE.MeshPhysicalMaterial({
        color: 0x8b7a6e,
        roughness: 0.2,
        metalness: 0.8,
        reflectivity: 0.9,
      }),
    );
    metalDecor.position.set(-0.4, 0.68, 0.2);
    room.add(metalDecor);

    // Small decorative sphere
    const decorSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 16, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0xc9a964,
        roughness: 0.28,
        metalness: 0.35,
        emissive: 0x9d7f50,
        emissiveIntensity: 0.08,
      }),
    );
    decorSphere.position.set(1.4, 0.7, 0.15);
    room.add(decorSphere);

    // WALL SCONCE
    const sconceArmR = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.08, 0.5),
      new THREE.MeshPhysicalMaterial({
        color: 0x1a1a1a,
        roughness: 0.15,
        metalness: 0.9,
        reflectivity: 0.92,
      }),
    );
    sconceArmR.position.set(5.92, 2.4, -0.5);
    room.add(sconceArmR);

    const sconceShadeR = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.32, 0.16),
      new THREE.MeshPhysicalMaterial({
        color: 0xf5e6d3,
        roughness: 0.38,
        metalness: 0.12,
        emissive: 0xf8d486,
        emissiveIntensity: 0.4,
        clearcoat: 0.3,
      }),
    );
    sconceShadeR.position.set(5.92, 2.4, 0.25);
    room.add(sconceShadeR);

    const sconceLight = new THREE.PointLight(0xf8d486, 0.95, 12);
    sconceLight.position.set(5.92, 2.4, 0.6);
    room.add(sconceLight);

    // TV CONSOLE / MEDIA UNIT - Enhanced
    const consoleBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.12, 0.55),
      new THREE.MeshPhysicalMaterial({
        color: 0x5a4a38,
        roughness: 0.42,
        metalness: 0.15,
        emissive: 0x3a2a18,
        emissiveIntensity: 0.08,
      }),
    );
    consoleBase.position.set(3.0, 0.52, -5.75);
    room.add(consoleBase);

    const consoleSupport = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 0.06, 0.4),
      new THREE.MeshStandardMaterial({
        color: 0x2d2620,
        roughness: 0.45,
        metalness: 0.18,
      }),
    );
    consoleSupport.position.set(3.0, 0.06, -5.68);
    room.add(consoleSupport);

    // Console shelves/compartments
    const consoleDivider = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.35, 0.48),
      new THREE.MeshStandardMaterial({
        color: 0x3a2a18,
        roughness: 0.5,
        metalness: 0.1,
      }),
    );
    consoleDivider.position.set(2.5, 0.4, -5.72);
    room.add(consoleDivider);

    // ACCENT WALL PANEL
    const accentPanel = new THREE.Mesh(
      new THREE.BoxGeometry(4.0, 2.5, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x2d2623, roughness: 0.68, metalness: 0 }),
    );
    accentPanel.position.set(0.5, 2.0, -5.92);
    room.add(accentPanel);

    // Window frame - right side
    const windowFrameOuter = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 2.2, 0.12),
      new THREE.MeshStandardMaterial({
        color: 0x1a1a1a,
        roughness: 0.5,
        metalness: 0.2,
      }),
    );
    windowFrameOuter.position.set(5.4, 3.2, -5.92);
    room.add(windowFrameOuter);

    const windowGlass1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.88, 0.98, 0.06),
      new THREE.MeshPhysicalMaterial({
        color: 0xc8d8f0,
        roughness: 0.08,
        metalness: 0.5,
        reflectivity: 0.85,
        clearcoat: 0.4,
      }),
    );
    windowGlass1.position.set(5.0, 3.6, -5.88);
    room.add(windowGlass1);

    const windowGlass2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.88, 0.98, 0.06),
      new THREE.MeshPhysicalMaterial({
        color: 0xc8d8f0,
        roughness: 0.08,
        metalness: 0.5,
        reflectivity: 0.85,
        clearcoat: 0.4,
      }),
    );
    windowGlass2.position.set(5.8, 3.6, -5.88);
    room.add(windowGlass2);

    const windowMullion = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 2.1, 0.08),
      new THREE.MeshStandardMaterial({
        color: 0x1a1a1a,
        roughness: 0.48,
        metalness: 0.25,
      }),
    );
    windowMullion.position.set(5.4, 3.2, -5.88);
    room.add(windowMullion);

    // CEILING - subtle accent
    const ceiling = new THREE.Mesh(
      new THREE.BoxGeometry(12, 0.08, 12),
      new THREE.MeshStandardMaterial({ color: 0x1f1f1f, roughness: 0.75, metalness: 0 }),
    );
    ceiling.position.set(0, 7.92, 0);
    room.add(ceiling);

    // WINDOW FRAME
    const windowFrame = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 3.0, 0.15),
      new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.55, metalness: 0.2 }),
    );
    windowFrame.position.set(5.92, 2.5, -2.5);
    windowFrame.rotation.y = Math.PI / 2;
    room.add(windowFrame);

    // WINDOW PANEL (glow)
    const windowPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(2.0, 2.8),
      new THREE.MeshStandardMaterial({
        color: 0xa8c8e1,
        roughness: 0.2,
        metalness: 0.05,
        emissive: 0xb8d0f0,
        emissiveIntensity: 0.25,
      }),
    );
    windowPanel.position.set(5.92, 2.4, -3.0);
    windowPanel.rotation.y = Math.PI / 2;
    room.add(windowPanel);

    // Floor shine (animated plane)
    const floorSheen = new THREE.Mesh(
      new THREE.PlaneGeometry(3.5, 2.0),
      new THREE.MeshStandardMaterial({
        color: 0x3d2817,
        roughness: 0.15,
        metalness: 0.35,
        transparent: true,
        opacity: 0.15,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    floorSheen.rotation.x = -Math.PI / 2;
    floorSheen.position.set(0.2, 0.1, 1.5);
    room.add(floorSheen);

    // Dust particles - enhanced
    const particleCount = 320;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 14;
      particlePositions[i * 3 + 1] = Math.random() * 6;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xf0e0d8,
      size: 0.018,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomEffect = new BloomEffect({
      intensity: 0.44,
      luminanceThreshold: 0.4,
      luminanceSmoothing: 0.62,
    });
    composer.addPass(new EffectPass(camera, bloomEffect));

    const pointer = new THREE.Vector2(0, 0);
    const pointerTarget = new THREE.Vector2(0, 0);
    const onMouseMove = (event: MouseEvent) => {
      const bounds = container.getBoundingClientRect();
      pointerTarget.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointerTarget.y = -((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove);

    room.scale.setScalar(0.95);
    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro.from(room.scale, { x: 0.92, y: 0.92, z: 0.92, duration: 2.0 }, 0);
    intro.from(
      camera.position,
      { x: 6.5, y: 2.2, z: 8.8, duration: 2.2 },
      0,
    );
    intro.to(
      [pendantLight1, pendantLight2],
      { intensity: 0, duration: 0.8 },
      0,
    );
    intro.to(
      [pendantLight1, pendantLight2],
      { intensity: 1.4, duration: 1.4, stagger: 0.15 },
      0.8,
    );
    intro.to(
      accentLight,
      { intensity: 0, duration: 0.5 },
      0,
    );
    intro.to(
      accentLight,
      { intensity: 0.35, duration: 1.0 },
      1.2,
    );

    let frame = 0;
    const clock = new THREE.Clock();
    const baseCam = new THREE.Vector3(5.2, 2.8, 6.5);
    const render = () => {
      const elapsed = clock.getElapsedTime();
      pointer.lerp(pointerTarget, 0.05);

      room.rotation.y = pointer.x * 0.15 + Math.sin(elapsed * 0.4) * 0.08;
      room.rotation.x = pointer.y * 0.08 + Math.cos(elapsed * 0.35) * 0.04;

      camera.position.x = baseCam.x + pointer.x * 1.5;
      camera.position.y = baseCam.y + pointer.y * 0.7 + Math.sin(elapsed * 0.6) * 0.08;
      camera.position.z = baseCam.z - pointer.y * 0.5;

      floorSheen.position.y = 0.1 + Math.sin(elapsed * 0.7) * 0.018;
      particles.rotation.y += 0.00012;

      camera.lookAt(0.5, 1.5, 0.5);

      composer.render();
      frame = window.requestAnimationFrame(render);
    };
    render();

    const onResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      composer.setSize(width, height);
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.cancelAnimationFrame(frame);
      intro.kill();
      scene.traverse((object: any) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material: any) => material.dispose());
        }
      });
      renderer.dispose();
      composer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[#101012]">
      <motion.div style={{ y }} className="absolute inset-0 will-change-transform">
        <BuildUpScene />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/18 to-black/55" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/65 via-black/35 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-[60%] bg-gradient-to-r from-black/42 via-black/24 to-transparent" />
        <motion.div
          className="pointer-events-none absolute -left-24 top-[12%] h-[360px] w-[360px] rounded-full bg-gold/12 blur-3xl"
          animate={{ x: [0, 50, 0], y: [0, -20, 0], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute left-[5%] top-[35%] h-[240px] w-[240px] rounded-full bg-gold/8 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, 50, 0], opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute -left-16 bottom-[20%] h-[280px] w-[280px] rounded-full bg-gold/10 blur-3xl"
          animate={{ x: [0, 60, 0], y: [0, -30, 0], opacity: [0.2, 0.38, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="pointer-events-none absolute right-[10%] top-[22%] h-[220px] w-[220px] rounded-full bg-cream/10 blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, 24, 0], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute left-[8%] top-[50%] h-2 w-32 bg-gradient-to-r from-gold/40 to-transparent"
          animate={{ opacity: [0.1, 0.4, 0.1], width: ["128px", "160px", "128px"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute left-[12%] bottom-[35%] h-1 w-24 bg-gradient-to-r from-cream/30 to-transparent"
          animate={{ opacity: [0.08, 0.3, 0.08], width: ["96px", "120px", "96px"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
        <motion.div
          className="pointer-events-none absolute left-0 top-[28%] h-[1px] w-[280px] bg-gradient-to-r from-gold/20 via-gold/5 to-transparent"
          animate={{ opacity: [0.1, 0.25, 0.1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      <motion.div
        style={{ y: titleY, opacity }}
        className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-32 md:px-10 md:pb-40"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="eyebrow mb-8 text-gold"
        >
          Curated Interior Studio · Residential & Hospitality
        </motion.p>

        <h1 className="font-display text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] max-w-5xl text-cream">
          {"Designing lived-in".split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mr-[0.25em] inline-block"
            >
              {word}
            </motion.span>
          ))}
          <br />
          <motion.span
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            interiors with <em className="font-light not-italic text-gold">soul</em>.
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12 flex flex-wrap items-center gap-5"
        >
          <Link
            to="/projects"
            className="eyebrow border border-gold/60 bg-gold px-8 py-4 text-navy transition-colors duration-500 hover:bg-cream"
          >
            View projects
          </Link>
          <Link
            to="/contact"
            className="eyebrow border border-cream/40 px-8 py-4 text-cream transition-colors duration-500 hover:border-gold hover:text-gold"
          >
            Book a consultation
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/70"
      >
        <span className="eyebrow text-[10px]">Move mouse</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
