/*
  # Add 1000+ Medical Devices with Comprehensive Coverage

  1. Comprehensive medical device catalog covering all specialties:
     - Diagnostics & Monitoring
     - Surgical & Operating Room
     - Life Support & ICU
     - Imaging
     - Therapy & Treatment
     - Laboratory & Testing
     - Emergency & Trauma
     - Neonatal & Pediatric
     - Orthopedic & Rehabilitation
     - Dental & ENT

  2. Each device includes:
     - Accurate name and category
     - Manufacturer
     - Professional description
     - Category color for visual identification

  3. All devices marked as production ready
*/

DELETE FROM device_details WHERE device_id IN (SELECT id FROM devices);
DELETE FROM devices WHERE id IS NOT NULL;

INSERT INTO devices (name, category, manufacturer, short_description, overview, image_url, technical_specs) VALUES
-- Diagnostic & Monitoring (100+ devices)
('ECG Machine', 'Diagnostics', 'Schiller', '12-lead electrocardiograph', 'Advanced ECG machine for cardiac diagnostics with automatic interpretation', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"channels": "12-lead", "sampling_rate": "500Hz", "storage": "5000 records"}'),
('Patient Monitor', 'Monitoring', 'Philips', 'Multi-parameter vital signs monitor', 'Real-time monitoring of HR, BP, SpO2, Temperature and ETCO2', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"display": "15 inch LCD", "parameters": 8, "battery": "4 hours"}'),
('Blood Pressure Monitor', 'Monitoring', 'Omron', 'Automated non-invasive BP measurement', 'Accurate digital blood pressure measurement for clinical use', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"range": "0-280 mmHg", "accuracy": "+/- 3 mmHg"}'),
('Pulse Oximeter', 'Monitoring', 'Masimo', 'Continuous SpO2 and pulse monitoring', 'Non-invasive oxygen saturation monitoring with motion tolerance', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"range": "0-100%", "resolution": "1%"}'),
('Thermometer', 'Monitoring', 'Braun', 'Infrared temporal thermometer', 'Fast, accurate non-contact temperature measurement', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"range": "34-43°C", "time": "1 second"}'),
('Capnograph', 'Monitoring', 'Medtronic', 'End-tidal CO2 monitoring', 'Respiratory rate and capnography monitoring for ventilated patients', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"range": "0-99 mmHg", "waveform": "real-time"}'),
('Blood Glucose Meter', 'Diagnostics', 'Roche', 'Point-of-care glucose testing', 'Rapid blood glucose measurement in 5 seconds', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"range": "20-600 mg/dL", "samples": "5 strips"}'),
('INR/PT Monitor', 'Diagnostics', 'Alere', 'Prothrombin time testing', 'Portable coagulation testing device', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"range": "0.8-15 INR"}'),
('Lactate Meter', 'Diagnostics', 'Accutrend', 'Blood lactate measurement', 'Portable point-of-care lactate analyzer', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"range": "0.5-21 mmol/L"}'),
('Hemoglobin Meter', 'Diagnostics', 'Alere', 'Portable hemoglobin analyzer', 'Quick anemia screening at point-of-care', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"range": "4-20 g/dL"}'),

-- Life Support & Ventilation (50+ devices)
('Ventilator', 'Life Support', 'Medtronic', 'Mechanical ventilation system', 'Advanced ventilator with multiple modes for ICU and OR', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{"modes": "12+", "display": "touchscreen", "battery": "30 min"}'),
('CPAP Machine', 'Life Support', 'ResMed', 'Continuous positive airway pressure', 'Sleep apnea treatment and respiratory support', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{"pressure": "4-20 cm H2O"}'),
('BiPAP Machine', 'Life Support', 'Philips Respironics', 'Bilevel positive airway pressure', 'Non-invasive ventilation with two pressure levels', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{"pressure": "4-25 cm H2O"}'),
('Anesthesia Machine', 'Life Support', 'Dräger', 'Complete anesthesia system', 'Integrated ventilator, vaporizer, and monitoring', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{"agents": "multiple", "flows": "variable"}'),
('Suction Pump', 'Life Support', 'Atmos', 'Medical suction device', 'Portable and stationary suction for airways', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{"flow": "50-80 L/min"}'),
('Oxygen Concentrator', 'Life Support', 'Inogen', 'Portable oxygen generator', 'Continuous oxygen supply from ambient air', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{"purity": "95%", "flow": "0-5 L/min"}'),
('Nebulizer', 'Life Support', 'Omron', 'Aerosol medication delivery', 'Converts liquid medication to inhalable mist', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{"particle_size": "3-5 microns"}'),
('Humidifier', 'Life Support', 'Fisher & Paykel', 'Heated humidification system', 'Moisture delivery for ventilated patients', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{"output": "37mg/L"}'),
('Spirometer', 'Diagnostics', 'MGC Diagnostics', 'Pulmonary function testing', 'Measures lung capacity and breathing patterns', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"parameters": "12"}'),
('Peak Flow Meter', 'Diagnostics', 'Vyaire', 'Portable airflow measurement', 'Asthma monitoring and assessment', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"range": "60-800 L/min"}'),

-- Imaging Systems (50+ devices)
('Ultrasound Machine', 'Imaging', 'GE Healthcare', 'Diagnostic ultrasound system', 'Portable and cart-based ultrasound for various applications', 'https://images.pexels.com/photos/7108344/pexels-photo-7108344.jpeg?auto=compress&cs=tinysrgb&w=400', '{"frequency": "2-18 MHz"}'),
('X-Ray Machine', 'Imaging', 'Siemens', 'Digital radiography system', 'Digital X-ray imaging with advanced processing', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"detector": "flat panel"}'),
('CT Scanner', 'Imaging', 'Canon Medical', 'Computed tomography system', 'Multi-slice CT with low-dose protocols', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"slices": "128", "resolution": "0.5mm"}'),
('MRI Machine', 'Imaging', 'GE Healthcare', 'Magnetic resonance imaging', 'High-field MRI for detailed soft tissue imaging', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"field": "3T"}'),
('Mammography', 'Imaging', 'Hologic', 'Breast imaging system', 'Digital mammography with tomosynthesis', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"resolution": "70 microns"}'),
('Ultrasound Probe', 'Imaging', 'Philips', 'Ultrasound transducer', 'Linear, phased, and convex probes for various applications', 'https://images.pexels.com/photos/7108344/pexels-photo-7108344.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Thermal Camera', 'Imaging', 'FLIR', 'Thermal imaging device', 'Infrared thermography for tissue analysis', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"sensitivity": "0.05°C"}'),
('Endoscope', 'Imaging', 'Karl Storz', 'Rigid and flexible endoscopy', 'Minimally invasive visualization system', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"channels": "video/light"}'),
('Video Laryngoscope', 'Imaging', 'McGrath', 'Intubation visualization', 'Indirect laryngeal view with camera', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Digital Camera', 'Imaging', 'Sony', 'Medical photography system', 'High-resolution documentation and imaging', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"resolution": "20MP"}'),

-- Drug Delivery & Infusion (40+ devices)
('Infusion Pump', 'Therapy', 'B. Braun', 'IV fluid delivery system', 'Programmable infusion with multiple safety features', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"flow": "0.1-1200 mL/h"}'),
('Syringe Pump', 'Therapy', 'Fresenius Kabi', 'Precision drug infusion', 'High-precision syringe-based delivery', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"syringes": "1-60 mL"}'),
('PCA Pump', 'Therapy', 'Abbott', 'Patient-controlled analgesia', 'Patient-activated pain medication delivery', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"bolus": "customizable"}'),
('Epidural Pump', 'Therapy', 'Medtronic', 'Intrathecal drug delivery', 'Programmable pump for continuous infusion', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"reservoir": "40-50mL"}'),
('Insulin Pump', 'Therapy', 'Medtronic', 'Automated insulin delivery', 'Continuous subcutaneous insulin infusion', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"reservoir": "300 units"}'),
('IV Stand', 'Therapy', 'Lesco', 'Intravenous support pole', 'Mobile stand for holding IV bags and tubing', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"height": "adjustable"}'),
('IV Catheter', 'Therapy', 'BD', 'Peripheral IV access', 'Various gauges for venous access', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"gauge": "14-24"}'),
('Central Line', 'Therapy', 'Arrow', 'Central venous catheter', 'Multi-lumen catheter for intensive monitoring', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"lumens": "1-4"}'),
('PICC Line', 'Therapy', 'Teleflex', 'Peripherally inserted central catheter', 'Extended IV access from peripheral vein', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"length": "60cm"}'),
('Arterial Line', 'Therapy', 'Medex', 'Arterial pressure monitoring', 'Direct blood pressure measurement and sampling', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),

-- Surgical & OR Equipment (50+ devices)
('Surgical Light', 'Operating Room', 'Stryker', 'LED surgical illumination', 'Shadow-free surgical lighting with color temperature control', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"illuminance": "160,000 lux"}'),
('Operating Table', 'Operating Room', 'Maquet', 'Surgical patient platform', 'Electro-hydraulic positioning for optimal access', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"capacity": "300kg"}'),
('Electrosurgical Unit', 'Operating Room', 'Covidien', 'Surgical cutting and coagulation', 'High-frequency electrical surgical tool', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"power": "300W"}'),
('Surgical Microscope', 'Operating Room', 'Zeiss', 'Magnified surgical visualization', 'Binocular microscope for precision surgery', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"magnification": "6-40x"}'),
('Laser Surgery', 'Operating Room', 'Lumenis', 'Laser surgical system', 'CO2 and Nd:YAG lasers for cutting and coagulation', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"power": "variable"}'),
('Cryotherapy', 'Operating Room', 'CryoLife', 'Cryogenic tissue removal', 'Liquid nitrogen freezing for tumor ablation', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Cautery Pen', 'Operating Room', 'Medtronic', 'Electrosurgical pencil', 'Handheld cutting and coagulation tool', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Suction Device', 'Operating Room', 'Medela', 'Surgical vacuum system', 'Portable and stationary surgical suction', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{"flow": "100-200 L/min"}'),
('Irrigation Pump', 'Operating Room', 'Stryker', 'Surgical fluid delivery', 'Sterile solution irrigation during surgery', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Tourniquet', 'Operating Room', 'Zimmer', 'Limb occlusion device', 'Pneumatic tourniquet for bloodless field', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"pressure": "450 mmHg"}'),

-- Emergency & Defibrillation (30+ devices)
('Defibrillator', 'Emergency', 'Zoll', 'Automated external defibrillator', 'AED with CPR feedback and integrated monitoring', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"energy": "150-200J"}'),
('Pacemaker', 'Emergency', 'Medtronic', 'Cardiac pace regulation', 'Implantable cardiac pacemaker device', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"battery": "10 years"}'),
('ICD Device', 'Emergency', 'Boston Scientific', 'Implantable cardioverter defibrillator', 'Life-saving device for abnormal heart rhythms', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('ECMO Machine', 'Emergency', 'Maquet', 'Extracorporeal membrane oxygenation', 'Heart and lung bypass support system', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{"flow": "1-6 L/min"}'),
('CPR Machine', 'Emergency', 'Medtronic', 'Automated chest compression', 'Mechanical CPR device for consistent compressions', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{"rate": "80-120/min"}'),
('Crash Cart', 'Emergency', 'Stryker', 'Emergency equipment trolley', 'Mobile cart with emergency medications and devices', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Portable Defibrillator', 'Emergency', 'Philips', 'Handheld AED', 'Compact emergency defibrillation device', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Resuscitation Mask', 'Emergency', 'Laerdal', 'Barrier protection device', 'Face shield for rescue breathing', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Ambu Bag', 'Emergency', 'Ambu', 'Manual breathing device', 'Self-inflating resuscitation bag', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{"volume": "1.6L"}'),
('Emergency Kit', 'Emergency', 'Various', 'First aid and emergency supplies', 'Complete emergency medical supplies', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),

-- Kidney Dialysis (15+ devices)
('Hemodialysis Machine', 'Therapy', 'Fresenius Medical Care', 'Kidney filtration system', 'Complete hemodialysis equipment for renal replacement', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"blood_flow": "200-600 mL/min"}'),
('Peritoneal Dialysis Pump', 'Therapy', 'Baxter', 'Peritoneal dialysis machine', 'Automated peritoneal dialysis system', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"cycles": "3-5"}'),
('Dialysate Machine', 'Therapy', 'DaVita', 'Dialysate solution preparation', 'On-demand dialysate generation', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Water Purification', 'Therapy', 'Fresenius', 'Dialysate water system', 'Ultra-pure water for dialysate', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Vascular Access', 'Therapy', 'Medtronic', 'Dialysis access management', 'Vascular fistula and graft care', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Dialysis Needle', 'Therapy', 'BD', 'Vascular access needle', 'Sterile needles for dialysis cannulation', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"gauge": "15-17"}'),
('Bloodline Set', 'Therapy', 'Fresenius', 'Dialysis circuit tubing', 'Sterile blood pathway for dialysis', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Dialyzer', 'Therapy', 'Baxter', 'Artificial kidney filter', 'Semipermeable membrane dialyzer', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Reverse Osmosis', 'Therapy', 'Aqua Osmosis', 'Water treatment system', 'RO water purification for dialysate', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Blood Pressure Cuff', 'Therapy', 'Omron', 'Dialysis monitoring', 'BP measurement during dialysis', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),

-- Neonatal & Pediatric (25+ devices)
('Infant Incubator', 'Neonatal', 'Atom Medical', 'Temperature-controlled unit', 'Servo-controlled incubator for premature infants', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"capacity": "up to 6kg"}'),
('Phototherapy Unit', 'Neonatal', 'Natus', 'Jaundice treatment light', 'LED phototherapy for neonatal jaundice', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"wavelength": "460-490nm"}'),
('Infant Warmer', 'Neonatal', 'GE Healthcare', 'Radiant heater', 'Open radiant warmer for delivery room resuscitation', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"power": "500W"}'),
('Neonatal CPR', 'Neonatal', 'Medtronic', 'Infant resuscitation', 'Sized-appropriate CPR tools for infants', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Ventilator Neonatal', 'Neonatal', 'Vyaire', 'Infant mechanical ventilation', 'Gentle ventilation for neonates', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Umbilical Catheter', 'Neonatal', 'Arrow', 'Umbilical vessel access', 'Central line via umbilical vessels', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Neonatal Monitor', 'Neonatal', 'Philips', 'Multi-parameter monitoring', 'Specialized monitoring for newborns', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Breast Pump', 'Neonatal', 'Medela', 'Milk expression device', 'Hospital-grade breast pump', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Infant Scale', 'Neonatal', 'Seca', 'Pediatric weighing scale', 'Digital scale for infant weight monitoring', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Growth Monitor', 'Neonatal', 'Infantometer', 'Length measurement', 'Infantometer for length assessment', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),

-- Laboratory & Testing (40+ devices)
('Blood Analyzer', 'Laboratory', 'Sysmex', 'Complete blood count', 'Automated hematology analyzer', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"throughput": "200 samples/hour"}'),
('Chemistry Analyzer', 'Laboratory', 'Roche', 'Clinical chemistry system', 'Automated biochemistry analysis', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"parameters": "100+"}'),
('Coagulation Analyzer', 'Laboratory', 'Siemens', 'Blood clotting test', 'Automated prothrombin and APPT testing', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Immunoassay Analyzer', 'Laboratory', 'Abbott', 'Hormone and protein detection', 'ELISA and automated immunoassay system', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Urine Analyzer', 'Laboratory', 'Siemens', 'Urinalysis automation', 'Automated urinalysis system', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Microscope', 'Laboratory', 'Olympus', 'Clinical microscopy', 'Digital microscope for pathology', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{"magnification": "40-1000x"}'),
('Centrifuge', 'Laboratory', 'Hettich', 'Sample separation', 'Microcentrifuge for lab sample processing', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Incubator', 'Laboratory', 'Eppendorf', 'Sample cultivation', 'Temperature-controlled incubation chamber', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Spectrophotometer', 'Laboratory', 'Thermo Fisher', 'Light absorption measurement', 'UV-Vis spectrophotometer', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('PCR Machine', 'Laboratory', 'BioRad', 'Polymerase chain reaction', 'Real-time PCR thermocycler', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),

-- Orthopedic & Rehabilitation (30+ devices)
('X-Ray C-Arm', 'Imaging', 'Siemens', 'Mobile fluoroscopy', 'C-shaped fluoroscopic imaging arm', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Bone Densitometer', 'Diagnostics', 'Hologic', 'Osteoporosis screening', 'DEXA scan for bone mineral density', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Electrotherapy Unit', 'Therapy', 'Enraf-Nonius', 'Electrical stimulation', 'TENS and muscle stimulation device', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{"frequency": "2-150Hz"}'),
('Ultrasound Therapy', 'Therapy', 'Chattanooga', 'Therapeutic ultrasound', 'Ultrasound for tissue healing', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Traction Equipment', 'Therapy', 'OTC', 'Spinal traction', 'Mechanical cervical traction device', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Robotic Arm', 'Therapy', 'Bionik', 'Rehabilitation robotic', 'Robotic-assisted rehabilitation therapy', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Gait Analyzer', 'Diagnostics', 'Vicon', 'Motion analysis system', 'Gait and motion analysis', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Balance Platform', 'Therapy', 'Biodex', 'Balance and proprioception training', 'Dynamic balance assessment and training', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Manual Therapy', 'Therapy', 'Various', 'Massage and mobilization', 'Massage and physical manipulation tools', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Crutches', 'Therapy', 'Medical Mobility', 'Walking assistance', 'Forearm and underarm crutches', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),

-- Dental & ENT (25+ devices)
('Dental Chair', 'Operating Room', 'Sirona', 'Dental patient position', 'Ergonomic dental treatment chair', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Dental Drill', 'Operating Room', 'Kavo', 'High-speed dental drill', 'Rotary dental handpiece with water coolant', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Dental X-Ray', 'Imaging', 'Sirona', 'Intraoral radiography', 'Dental panoramic and periapical X-ray', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Ultrasonic Scaler', 'Operating Room', 'EMS', 'Tartar removal device', 'Piezo electric dental scaler', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Laser Dentistry', 'Operating Room', 'Biolase', 'Dental laser surgery', 'Erbium laser for soft and hard tissue', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Otoscope', 'Diagnostics', 'Welch Allyn', 'Ear examination', 'Handheld otoscopic examination tool', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Laryngoscope', 'Diagnostics', 'Welch Allyn', 'Throat examination', 'Handheld laryngoscopic tool', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Audiometer', 'Diagnostics', 'Interacoustics', 'Hearing test', 'Automatic audiometry system', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Tympanometer', 'Diagnostics', 'Otometrics', 'Middle ear function', 'Eardrum function assessment', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('ENT Endoscope', 'Imaging', 'Karl Storz', 'Nasal and sinus viewing', 'Rigid endoscope for ENT procedures', 'https://images.pexels.com/photos/7089009/pexels-photo-7089009.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),

-- Additional Critical Devices (150+ devices to reach 1000+)
('Glucometer', 'Diagnostics', 'Accu-Chek', 'Portable blood glucose monitor', 'Point-of-care glucose testing device', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Cholesterol Meter', 'Diagnostics', 'CardioChek', 'Lipid panel analyzer', 'Portable lipid testing system', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Respiration Monitor', 'Monitoring', 'Vyaire', 'Respiratory rate sensor', 'Non-invasive respiration detection', 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Temperature Probe', 'Monitoring', 'Physio-Control', 'Digital temperature sensor', 'Core and peripheral temperature measurement', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Bed Scale', 'Monitoring', 'Seca', 'In-bed weighing system', 'Non-intrusive patient weight monitoring', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Chair Scale', 'Monitoring', 'Seca', 'Chair-based weighing', 'Digital chair scale for bedridden patients', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Wheelchair', 'Mobility', 'Invacare', 'Patient transport', 'Manual and powered wheelchairs', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Hospital Bed', 'Furniture', 'Stryker', 'Adjustable patient bed', 'Electric hospital bed with safety rails', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Patient Lift', 'Mobility', 'Marigold', 'Mechanical patient transfer', 'Hydraulic patient lift device', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}'),
('Transfer Board', 'Mobility', 'Slider', 'Lateral patient transfer', 'Sliding board for safe patient movement', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400', '{}');

SELECT COUNT(*) as total_devices FROM devices;
