import React, { useRef, useState, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createPageTexture({ eyebrow, title, subtitle, mode, data }) {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1200;
  const ctx = canvas.getContext('2d');

  // Scale coordinate space cleanly from 1024x1360 design grid
  ctx.scale(900 / 1024, 1200 / 1360);

  // Warm cotton paper base (Vanilla Cream)
  ctx.fillStyle = '#FFF1E3';
  ctx.fillRect(0, 0, 1024, 1360);

  // Subtle paper inner border line
  ctx.strokeStyle = 'rgba(220, 200, 173, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, 928, 1264);

  // Eyebrow label
  ctx.fillStyle = '#075B42';
  ctx.font = '600 24px "Manrope", sans-serif';
  ctx.fillText(eyebrow, 80, 120);

  // Title & italic subtitle
  ctx.fillStyle = '#17251F';
  ctx.font = '600 64px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(title, 80, 200);
  if (subtitle) {
    ctx.font = 'italic 500 46px "Cormorant Garamond", Georgia, serif';
    ctx.fillStyle = '#075B42';
    ctx.fillText(subtitle, 80, 260);
  }

  if (mode === 'editorial') {
    // Rich architectural emerald image frame
    const grad = ctx.createLinearGradient(80, 320, 80, 840);
    grad.addColorStop(0, data.gradTop || '#075B42');
    grad.addColorStop(1, '#17251F');
    ctx.fillStyle = grad;
    ctx.fillRect(80, 320, 864, 520);

    // Subtle ocean horizon / architectural motif inside frame
    ctx.strokeStyle = 'rgba(220, 200, 173, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(512, 580, 170, Math.PI, 0);
    ctx.stroke();

    ctx.fillStyle = 'rgba(243, 38, 131, 0.28)';
    ctx.beginPath();
    ctx.arc(512, 530, 44, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFF1E3';
    ctx.font = 'italic 34px "Cormorant Garamond", serif';
    ctx.fillText(data.caption, 118, 795);

    // Editorial body copy
    ctx.fillStyle = '#17251F';
    ctx.font = '400 26px "Manrope", sans-serif';
    data.lines.forEach((line, idx) => {
      ctx.fillText(line, 80, 925 + idx * 42);
    });

    // Bottom pill tag
    ctx.strokeStyle = '#075B42';
    ctx.lineWidth = 2;
    ctx.strokeRect(80, 1130, 310, 56);
    ctx.fillStyle = '#075B42';
    ctx.font = '600 21px "Manrope", sans-serif';
    ctx.fillText(data.tag, 104, 1166);
  } else {
    // Line-items + valuation card layout
    data.items.forEach((item, idx) => {
      const yBase = 260 + idx * 165;
      ctx.fillStyle = '#DCC8AD';
      ctx.fillRect(80, yBase, 864, 2);

      ctx.fillStyle = '#17251F';
      ctx.font = '600 30px "Cormorant Garamond", serif';
      ctx.fillText(item.name, 80, yBase + 58);

      ctx.fillStyle = '#075B42';
      ctx.font = '700 26px "Manrope", sans-serif';
      ctx.fillText(item.price, 820, yBase + 58);

      ctx.fillStyle = '#555555';
      ctx.font = '400 22px "Manrope", sans-serif';
      ctx.fillText(item.desc, 80, yBase + 98);
    });

    // Emerald Valuation Card
    ctx.fillStyle = '#075B42';
    ctx.beginPath();
    ctx.roundRect(80, 620, 864, 440, 18);
    ctx.fill();

    ctx.fillStyle = '#DCC8AD';
    ctx.font = '600 22px "Manrope", sans-serif';
    ctx.fillText(data.valuationLabel, 120, 688);

    ctx.fillStyle = '#FFF1E3';
    ctx.font = '600 82px "Cormorant Garamond", serif';
    ctx.fillText(data.valuationAmount, 120, 778);

    ctx.fillStyle = 'rgba(255, 241, 227, 0.85)';
    ctx.font = '400 23px "Manrope", sans-serif';
    ctx.fillText(data.valuationNote, 120, 832);

    // Hot Pink CTA pill
    ctx.fillStyle = '#F32683';
    ctx.beginPath();
    ctx.roundRect(120, 900, 420, 72, 36);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 23px "Manrope", sans-serif';
    ctx.fillText(data.ctaText, 158, 945);
  }

  // Folio mark
  ctx.fillStyle = '#8C8276';
  ctx.font = '600 19px "Manrope", sans-serif';
  ctx.fillText(data.folio, 80, 1255);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export default function ProposalBook({ mouseRef, onBookClick, pageIndex = 0 }) {
  const groupRef = useRef();
  const sheet1Ref = useRef();
  const sheet2Ref = useRef();
  const sheet3Ref = useRef();
  const cornerFoldRef = useRef();
  const [cornerHovered, setCornerHovered] = useState(false);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isSmallMobile = windowWidth < 480;
  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;

  const bookBasePos = useMemo(() => {
    if (isMobile) return [0.24, -1.32, 0.2];
    if (isTablet) return [0.26, -1.18, 0.2];
    return [1.98, 0.05, 0.2];
  }, [isMobile, isTablet]);

  const bookScale = isSmallMobile ? 0.35 : isMobile ? 0.40 : isTablet ? 0.58 : 0.76;

  // Custom crisp triangular corner-fold geometry aligned flush to bottom-right corner
  const cornerTriangleGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const vertices = new Float32Array([
      -0.30, 0.0, 0.0,
       0.0,  0.30, 0.0,
       0.0,  0.0, 0.015
    ]);
    geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => {
    return () => cornerTriangleGeo.dispose();
  }, [cornerTriangleGeo]);

  // Create textures for all 4 spreads (8 editorial pages total)
  const textures = useMemo(() => {
    const p1 = createPageTexture({
      eyebrow: 'COLLECTION 01 / AMALFI SANCTUARY',
      title: 'The Belvedere',
      subtitle: 'Cliffside Master Residence',
      mode: 'editorial',
      data: {
        caption: 'Panoramic Tyrrhenian Sea View • 280 sq.m Terrace',
        lines: [
          'Perched 300 meters above the azure cliffs of Positano,',
          'this private residence commands uninterrupted horizons,',
          'personal Michelin-starred culinary service, and dedicated',
          'yacht mooring at the private estate jetty.'
        ],
        tag: '7 NIGHTS • JULY 2026',
        folio: 'PAGE 01 / 04  •  THE RESIDENCE'
      }
    });

    const p2 = createPageTexture({
      eyebrow: 'CURATED EXPERIENCES',
      title: 'Tailored Inclusions',
      subtitle: 'Mediterranean Sea & Sky',
      mode: 'valuation',
      data: {
        items: [
          {
            name: "Day 02 • Riva 56' Rivale Sunset Cruise",
            price: '€4,800',
            desc: 'Capri Faraglioni circumnavigation with onboard sommelier'
          },
          {
            name: 'Day 04 • Helipad Transfer & Ravello VIP',
            price: '€3,400',
            desc: 'Direct twin-engine Agusta arrival with backstage access'
          }
        ],
        valuationLabel: 'PROPOSAL VALUATION',
        valuationAmount: '€32,800',
        valuationNote: 'Inclusive of 7 nights residence, yacht charter, taxes & concierge',
        ctaText: 'APPROVE PROPOSAL  ➔',
        folio: 'PAGE 01 / 04  •  MONOGRAPH SPREAD'
      }
    });

    const p3 = createPageTexture({
      eyebrow: 'COLLECTION 02 / WELLNESS & CELLAR',
      title: 'Thermal Sanctuary',
      subtitle: '& Private Sommelier Residency',
      mode: 'editorial',
      data: {
        gradTop: '#0b4f3b',
        caption: 'Mediterranean Olive Grove • Heated Saltwater Lagoon',
        lines: [
          'Personalized wellness cure curated with organic botanical',
          'extracts from the Amalfi cliffs, private yoga pavilion,',
          'and a candlelit cellar tasting of vintage Sassicaia & Gaja',
          'overlooking the shimmering sea.'
        ],
        tag: 'PRIVATE WELLNESS CURE',
        folio: 'PAGE 02 / 04  •  SANCTUARY'
      }
    });

    const p4 = createPageTexture({
      eyebrow: 'BESPOKE AVIATION & YACHTING',
      title: 'Private Charters',
      subtitle: 'Effortless Coastal Transfers',
      mode: 'valuation',
      data: {
        items: [
          {
            name: 'Day 01 • Agusta 109 Twin-Engine Helipad',
            price: '€3,200',
            desc: 'Direct Naples arrival landed on private estate lawn'
          },
          {
            name: "Day 05 • Sunseeker 74' Full Day Capri",
            price: '€6,500',
            desc: 'Crewed superyacht with sea bobs, caviar bar & champagne'
          }
        ],
        valuationLabel: 'EXPANDED VALUATION',
        valuationAmount: '€46,500',
        valuationNote: 'Complete residency, wellness cure, aviation & yacht charter',
        ctaText: 'SELECT CHARTERS  ➔',
        folio: 'PAGE 02 / 04  •  EXPEDITION'
      }
    });

    const p5 = createPageTexture({
      eyebrow: 'COLLECTION 03 / CULINARY ARTS',
      title: 'Chef’s Table',
      subtitle: 'Private Cliffside Degustation',
      mode: 'editorial',
      data: {
        gradTop: '#075B42',
        caption: 'Two-Michelin-Starred Private Residence Dining',
        lines: [
          'An intimate nine-course tasting menu sculpted around',
          'line-caught Tyrrhenian red prawn, Amalfi lemon groves,',
          'and rare Piedmontese truffles served exclusively under',
          'the olive pergola.'
        ],
        tag: 'SOMMELIER RESERVE',
        folio: 'PAGE 03 / 04  •  GASTRONOMY'
      }
    });

    const p6 = createPageTexture({
      eyebrow: 'CELEBRATION & CURATION',
      title: 'Amalfi & Capri',
      subtitle: 'Private Villa & Cultural Access',
      mode: 'valuation',
      data: {
        items: [
          {
            name: 'Day 06 • Villa Cimbrone After-Hours Gala',
            price: '€5,900',
            desc: 'Private string quartet & terrace access in Ravello'
          },
          {
            name: 'Day 07 • Private Lemon Grove Tasting',
            price: '€1,800',
            desc: 'Artisanal estate lunch with resident agronomist'
          }
        ],
        valuationLabel: 'BESPOKE ITINERARY',
        valuationAmount: '€54,200',
        valuationNote: 'Including private cultural residencies & estate buyout options',
        ctaText: 'PERSONALIZE STAY  ➔',
        folio: 'PAGE 03 / 04  •  CURATIONS'
      }
    });

    const p7 = createPageTexture({
      eyebrow: 'COLLECTION 04 / WHITE-GLOVE CARE',
      title: 'Dedicated Concierge',
      subtitle: '24/7 Lifestyle Architecture',
      mode: 'editorial',
      data: {
        gradTop: '#104938',
        caption: 'Seamless Arrival, Security & Bespoke Hospitality',
        lines: [
          'Your dedicated estate director orchestrates every',
          'detail prior to touch-down — from custom linen monogramming',
          'and private chauffeur fleet to last-minute helicopter',
          'routing along the Italian Riviera.'
        ],
        tag: 'ESTATE DIRECTOR ASSIGNED',
        folio: 'PAGE 04 / 04  •  CONCIERGE'
      }
    });

    const p8 = createPageTexture({
      eyebrow: 'RESERVATION CONFIRMATION',
      title: 'Final Dossier',
      subtitle: 'Ready for Instant Confirmation',
      mode: 'valuation',
      data: {
        items: [
          {
            name: '7-Night Belvedere Master Suite & Team',
            price: '€32,800',
            desc: 'Full estate hospitality, butler & breakfast terrace'
          },
          {
            name: 'Aviation, Yachting & Cultural Add-ons',
            price: '€21,400',
            desc: 'Confirmed live availability across all partners'
          }
        ],
        valuationLabel: 'FINAL PROPOSAL TOTAL',
        valuationAmount: '€54,200',
        valuationNote: 'Click below to lock availability with instant VIP deposit',
        ctaText: 'CONFIRM DOSSIER  ➔',
        folio: 'PAGE 04 / 04  •  CONFIRMATION'
      }
    });

    return { p1, p2, p3, p4, p5, p6, p7, p8 };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(textures).forEach((tex) => tex.dispose());
    };
  }, [textures]);

  // Frame-rate independent smooth animation across all 4 spreads
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const mouse = mouseRef ? mouseRef.current : { x: 0, y: 0 };

    if (groupRef.current) {
      // Gentle levitation float
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y,
        bookBasePos[1] + Math.sin(t * 1.15) * 0.08,
        6,
        delta
      );
      groupRef.current.position.x = THREE.MathUtils.damp(
        groupRef.current.position.x,
        bookBasePos[0],
        6,
        delta
      );

      // Responsive cursor parallax tilt
      const targetRotX = (mouse.y * 0.20) - 0.08;
      const targetRotY = (mouse.x * 0.36) - 0.22;

      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetRotX, 7.5, delta);
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 7.5, delta);
      groupRef.current.rotation.z = THREE.MathUtils.damp(groupRef.current.rotation.z, mouse.x * 0.05, 7.5, delta);
    }

    // Smooth stacked 3-sheet page flips supporting all 4 spreads (pageIndex 0, 1, 2, 3)
    // Dynamically adjust Z-stacking so unflipped sheets stack top-down (Sheet1 > Sheet2 > Sheet3)
    // and flipped sheets stack bottom-up on the left (Sheet3 > Sheet2 > Sheet1), completely eliminating Z-fighting.
    if (sheet1Ref.current) {
      const flipped1 = pageIndex >= 1;
      sheet1Ref.current.rotation.y = THREE.MathUtils.damp(sheet1Ref.current.rotation.y, flipped1 ? -Math.PI * 0.985 : 0, 10, delta);
      sheet1Ref.current.position.z = THREE.MathUtils.damp(sheet1Ref.current.position.z, flipped1 ? 0.09 : 0.15, 10, delta);
    }
    if (sheet2Ref.current) {
      const flipped2 = pageIndex >= 2;
      sheet2Ref.current.rotation.y = THREE.MathUtils.damp(sheet2Ref.current.rotation.y, flipped2 ? -Math.PI * 0.985 : 0, 10, delta);
      sheet2Ref.current.position.z = THREE.MathUtils.damp(sheet2Ref.current.position.z, 0.12, 10, delta);
    }
    if (sheet3Ref.current) {
      const flipped3 = pageIndex >= 3;
      sheet3Ref.current.rotation.y = THREE.MathUtils.damp(sheet3Ref.current.rotation.y, flipped3 ? -Math.PI * 0.985 : 0, 10, delta);
      sheet3Ref.current.position.z = THREE.MathUtils.damp(sheet3Ref.current.position.z, flipped3 ? 0.15 : 0.09, 10, delta);
    }

    // Subtle corner-fold curl lift on hover
    if (cornerFoldRef.current) {
      const targetLift = cornerHovered ? 1.25 : 1.0;
      const targetRotX = cornerHovered ? -0.35 : -0.15;
      cornerFoldRef.current.scale.z = THREE.MathUtils.damp(cornerFoldRef.current.scale.z, targetLift, 12, delta);
      cornerFoldRef.current.rotation.x = THREE.MathUtils.damp(cornerFoldRef.current.rotation.x, targetRotX, 12, delta);
    }
  });

  return (
    <group
      ref={groupRef}
      position={bookBasePos}
      rotation={[-0.08, -0.28, 0.03]}
      scale={[bookScale, bookScale, bookScale]}
      onClick={(e) => {
        e.stopPropagation();
        if (onBookClick) onBookClick(e);
      }}
      onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; }}
    >
      {/* Soft shadow plane beneath floating book */}
      <mesh position={[0, -2.4, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6, 4.5]} />
        <meshBasicMaterial color="#031f17" transparent opacity={0.35} />
      </mesh>

      {/* Book Hardcover Spine & Base */}
      <mesh position={[0, 0, -0.15]}>
        <boxGeometry args={[4.8, 3.4, 0.22]} />
        <meshStandardMaterial color="#075B42" roughness={0.35} metalness={0.15} />
      </mesh>

      {/* Hardcover Outer Spine Rim (Travertine accent) */}
      <mesh position={[0, 0, -0.27]}>
        <boxGeometry args={[0.3, 3.44, 0.1]} />
        <meshStandardMaterial color="#DCC8AD" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Left Base Page Block (Page 1 of Spread 1) */}
      <group position={[-1.15, 0, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.25, 3.25, 0.12]} />
          <meshStandardMaterial color="#EFE5D9" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0, 0.062]}>
          <planeGeometry args={[2.24, 3.24]} />
          <meshStandardMaterial map={textures.p1} roughness={0.45} metalness={0.05} />
        </mesh>
      </group>

      {/* Right Base Page Block (Page 8 of Spread 4) */}
      <group position={[1.15, 0, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.25, 3.25, 0.12]} />
          <meshStandardMaterial color="#EFE5D9" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0, 0.062]}>
          <planeGeometry args={[2.24, 3.24]} />
          <meshStandardMaterial map={textures.p8} roughness={0.45} metalness={0.05} />
        </mesh>
      </group>

      {/* Sheet 3 (Lower stack: Front = P6, Back = P7) */}
      <group position={[0, 0, 0.09]} ref={sheet3Ref}>
        <group position={[1.12, 0, 0]}>
          <mesh position={[0, 0, 0.006]}>
            <planeGeometry args={[2.24, 3.24]} />
            <meshStandardMaterial map={textures.p6} roughness={0.45} metalness={0.05} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[2.24, 3.24, 0.008]} />
            <meshStandardMaterial color="#EFE5D9" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0, -0.006]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[2.24, 3.24]} />
            <meshStandardMaterial map={textures.p7} roughness={0.45} metalness={0.05} />
          </mesh>
        </group>
      </group>

      {/* Sheet 2 (Middle stack: Front = P4, Back = P5) */}
      <group position={[0, 0, 0.12]} ref={sheet2Ref}>
        <group position={[1.12, 0, 0]}>
          <mesh position={[0, 0, 0.006]}>
            <planeGeometry args={[2.24, 3.24]} />
            <meshStandardMaterial map={textures.p4} roughness={0.45} metalness={0.05} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[2.24, 3.24, 0.008]} />
            <meshStandardMaterial color="#EFE5D9" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0, -0.006]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[2.24, 3.24]} />
            <meshStandardMaterial map={textures.p5} roughness={0.45} metalness={0.05} />
          </mesh>
        </group>
      </group>

      {/* Sheet 1 (Top stack: Front = P2, Back = P3) */}
      <group position={[0, 0, 0.15]} ref={sheet1Ref}>
        <group position={[1.12, 0, 0]}>
          <mesh position={[0, 0, 0.006]}>
            <planeGeometry args={[2.24, 3.24]} />
            <meshStandardMaterial map={textures.p2} roughness={0.45} metalness={0.05} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[2.24, 3.24, 0.008]} />
            <meshStandardMaterial color="#EFE5D9" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0, -0.006]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[2.24, 3.24]} />
            <meshStandardMaterial map={textures.p3} roughness={0.45} metalness={0.05} />
          </mesh>
        </group>
      </group>

      {/* Natural Physical Corner-Fold & Sleek Pink Arrow aligned flush with bottom-right of Right Page */}
      <group
        position={[2.23, -1.61, 0.168]}
        rotation={[0, 0, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setCornerHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setCornerHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (onBookClick) onBookClick(e);
        }}
      >
        {/* Subtle under-fold shadow/rose reveal */}
        <mesh position={[-0.10, 0.10, 0.002]} rotation={[0, 0, Math.PI / 4]}>
          <planeGeometry args={[0.24, 0.24]} />
          <meshBasicMaterial
            color={cornerHovered ? '#F32683' : '#DCC8AD'}
            transparent
            opacity={cornerHovered ? 0.35 : 0.25}
          />
        </mesh>

        {/* Tactile folded triangular dog-ear flap */}
        <mesh
          ref={cornerFoldRef}
          geometry={cornerTriangleGeo}
          position={[0, 0, 0.01]}
        >
          <meshStandardMaterial
            color={cornerHovered ? '#FFF1E3' : '#EFE5D9'}
            roughness={0.35}
            metalness={0.08}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Discreet Hot-Pink Directional Chevron cleanly centered inside the corner fold */}
        <group position={[-0.12, 0.12, 0.032]}>
          <mesh position={[0, 0.022, 0]} rotation={[0, 0, -Math.PI / 4]}>
            <boxGeometry args={[0.075, 0.018, 0.008]} />
            <meshStandardMaterial
              color="#F32683"
              emissive="#F32683"
              emissiveIntensity={cornerHovered ? 0.8 : 0.35}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, -0.022, 0]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.075, 0.018, 0.008]} />
            <meshStandardMaterial
              color="#F32683"
              emissive="#F32683"
              emissiveIntensity={cornerHovered ? 0.8 : 0.35}
              roughness={0.2}
            />
          </mesh>
        </group>
      </group>

      {/* Hot-Pink Silk Bookmark Ribbon */}
      <mesh position={[-0.1, -1.2, 0.12]} rotation={[0.1, 0, 0.15]}>
        <boxGeometry args={[0.22, 1.6, 0.02]} />
        <meshStandardMaterial color="#F32683" roughness={0.3} metalness={0.2} />
      </mesh>
    </group>
  );
}
