-- Insert Insurance Types
INSERT INTO insurance_types (name, description) VALUES
  ('Health', 'Medical and health coverage plans'),
  ('Motor', 'Vehicle insurance for cars and bikes'),
  ('Life', 'Life insurance and term plans'),
  ('Travel', 'Travel insurance for domestic and international trips');

-- Insert Health Insurance Plans
INSERT INTO insurance_plans (type_id, provider_name, coverage_amount, premium, benefits) VALUES
  (1, 'Star Health Comprehensive', 500000, 8500, ARRAY['Cashless hospitalization', 'Pre and post hospitalization', 'Daycare procedures', 'Ambulance charges', 'No room rent limit']),
  (1, 'HDFC Ergo Optima Secure', 1000000, 15000, ARRAY['Unlimited restoration of cover', 'No claim bonus up to 100%', 'Wellness programs', 'Health checkups', 'Mental illness coverage']),
  (1, 'Max Bupa Health Companion', 300000, 6200, ARRAY['Cashless treatment', 'Daily hospital cash', 'Alternative treatments covered', 'Pre-existing diseases after 2 years', 'Maternity coverage']),
  (1, 'Care Health Insurance', 750000, 11500, ARRAY['Worldwide coverage', 'Organ donor expenses', 'Robotic surgery', 'AYUSH treatment', 'Modern treatments']),
  (1, 'Bajaj Allianz Health Guard', 500000, 7800, ARRAY['48 critical illnesses', 'Personal accident cover', 'No medical check-up', 'Tax benefits', 'Home healthcare']);

-- Insert Motor Insurance Plans
INSERT INTO insurance_plans (type_id, provider_name, coverage_amount, premium, benefits) VALUES
  (2, 'ICICI Lombard Comprehensive', 500000, 12500, ARRAY['Zero depreciation', '24x7 roadside assistance', 'Engine protection', 'Personal accident cover', 'NCB protection']),
  (2, 'HDFC ERGO Motor Complete', 750000, 14200, ARRAY['Consumables cover', 'Key and lock replacement', 'Tyre protection', 'Return to invoice', 'Passenger cover']),
  (2, 'Bajaj Allianz Motor Plus', 400000, 9800, ARRAY['Bumper to bumper cover', 'Daily allowance', 'Loss of personal belongings', 'Emergency transport', 'Medical expenses']),
  (2, 'Tata AIG Car Insurance', 600000, 11000, ARRAY['Zero dep add-on', 'Hydrostatic lock cover', 'Emergency assistance', 'Theft protection', 'Natural calamity cover']),
  (2, 'Reliance General Two Wheeler', 200000, 3500, ARRAY['Third party liability', 'Personal accident', 'Theft cover', 'Roadside assistance', 'Quick claim settlement']);

-- Insert Life Insurance Plans
INSERT INTO insurance_plans (type_id, provider_name, coverage_amount, premium, benefits) VALUES
  (3, 'LIC Tech Term Plan', 10000000, 18000, ARRAY['Pure term insurance', 'Critical illness rider', 'Accidental death benefit', 'Waiver of premium', 'Tax benefits u/s 80C']),
  (3, 'HDFC Life Click2Protect', 25000000, 24000, ARRAY['Life cover', 'Income benefit option', 'Critical illness cover', 'Accidental disability', 'Premium waiver benefit']),
  (3, 'ICICI Pru iProtect Smart', 15000000, 20500, ARRAY['Flexible payout options', 'Terminal illness benefit', 'Return of premium option', 'Worldwide coverage', 'Online premium payment']),
  (3, 'Max Life Smart Secure Plus', 5000000, 12000, ARRAY['Monthly income option', 'Accelerated critical illness', 'Premium payment term options', 'Increasing life cover', 'Women discount']),
  (3, 'Bajaj Allianz Life eTouch', 7500000, 15500, ARRAY['65 year payout till age', 'Flexible sum assured', 'Online management', 'Quick claim processing', 'Affordable premiums']);

-- Insert Travel Insurance Plans
INSERT INTO insurance_plans (type_id, provider_name, coverage_amount, premium, benefits) VALUES
  (4, 'ICICI Lombard Travel Shield', 500000, 2500, ARRAY['Medical expenses abroad', 'Emergency evacuation', 'Trip cancellation', 'Lost passport assistance', 'Flight delay compensation']),
  (4, 'Digit Go Travel Insurance', 1000000, 3800, ARRAY['COVID-19 coverage', 'Adventure sports', 'Trip interruption', 'Personal liability', 'Baggage delay']),
  (4, 'Care Travel Insurance', 300000, 1800, ARRAY['Medical treatment overseas', 'Repatriation', 'Personal accident', 'Home burglary insurance', 'Cashless hospitalization']),
  (4, 'Bajaj Allianz Travel Prime', 750000, 4200, ARRAY['Study abroad cover', 'Trip extension', 'Missed connection', 'Sponsor protection', 'Legal assistance']),
  (4, 'Reliance Travel Insurance', 500000, 2200, ARRAY['Schengen compliant', 'Dental emergency', 'Pet care at home', 'Golf cover', 'Trip curtailment']);

-- Success message
SELECT 'Database seeded successfully! Insurance types and plans created.' as message;

