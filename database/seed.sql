-- Starter categories for the admin panel. Safe to run more than once.
INSERT INTO categories (type, name, slug) VALUES
  ('blog', 'Artificial Intelligence', 'artificial-intelligence'),
  ('blog', 'Software Development', 'software-development'),
  ('blog', 'Cloud Computing', 'cloud-computing'),
  ('blog', 'Business Automation', 'business-automation'),
  ('blog', 'Technology Trends', 'technology-trends'),
  ('blog', 'Digital Transformation', 'digital-transformation'),
  ('portfolio', 'Web Development', 'web-development'),
  ('portfolio', 'Mobile Applications', 'mobile-applications'),
  ('portfolio', 'Enterprise Software', 'enterprise-software'),
  ('portfolio', 'SaaS Platforms', 'saas-platforms'),
  ('portfolio', 'AI Solutions', 'ai-solutions'),
  ('portfolio', 'E-Commerce', 'e-commerce')
ON CONFLICT (type, slug) DO NOTHING;
