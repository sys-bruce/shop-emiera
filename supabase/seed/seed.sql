-- ============================================
-- SEED DATA FOR SHOP EMIERA
-- ============================================

-- ============================================
-- PRODUCTS SEED DATA
-- ============================================

-- Dresses
INSERT INTO public.products (name, slug, description, price, compare_price, category, images, sizes, colors, in_stock, stock_quantity, is_new, is_featured, rating, review_count)
VALUES
    ('Floral Midi Dress', 'floral-midi-dress', 'Beautiful floral print midi dress perfect for spring and summer occasions. Made from lightweight breathable fabric.', 3500, NULL, 'dresses', ARRAY['👗'], ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['Purple', 'Blue', 'Pink'], true, 25, true, true, 4.8, 12),

    ('Silk Maxi Dress', 'silk-maxi-dress', 'Elegant silk maxi dress for special occasions. Flowing silhouette with a flattering V-neckline.', 6800, 8500, 'dresses', ARRAY['👗'], ARRAY['XS', 'S', 'M', 'L'], ARRAY['Black', 'Navy', 'Burgundy'], true, 15, false, true, 4.9, 8),

    ('Casual Sundress', 'casual-sundress', 'Light and airy sundress for everyday wear. Perfect for warm Nairobi days.', 2800, NULL, 'dresses', ARRAY['👗'], ARRAY['S', 'M', 'L', 'XL'], ARRAY['Yellow', 'White', 'Green'], true, 40, true, false, 4.5, 6),

    ('Bodycon Dress', 'bodycon-dress', 'Figure-hugging bodycon dress that accentuates your curves. Stretchy comfortable fabric.', 4200, NULL, 'dresses', ARRAY['👗'], ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['Black', 'Red', 'Purple'], true, 20, false, true, 4.7, 15);

-- Tops
INSERT INTO public.products (name, slug, description, price, compare_price, category, images, sizes, colors, in_stock, stock_quantity, is_new, is_featured, is_sale, rating, review_count)
VALUES
    ('Linen Crop Top', 'linen-crop-top', 'Breathable linen crop top perfect for casual summer days. Pair with high-waisted bottoms.', 1200, 1800, 'tops', ARRAY['👚'], ARRAY['XS', 'S', 'M', 'L'], ARRAY['White', 'Beige', 'Black'], true, 50, false, true, true, 4.5, 23),

    ('Silk Blouse', 'silk-blouse', 'Luxurious silk blouse for office or evening wear. Elegant and comfortable.', 2200, 3200, 'tops', ARRAY['👔'], ARRAY['S', 'M', 'L', 'XL'], ARRAY['Cream', 'Blush', 'Navy'], true, 30, false, true, true, 4.7, 14),

    ('Off-Shoulder Top', 'off-shoulder-top', 'Trendy off-shoulder top with elastic neckline. Perfect for date night or brunch.', 1800, NULL, 'tops', ARRAY['👚'], ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['White', 'Black', 'Pink'], true, 35, true, false, false, 4.6, 9);

-- Bottoms
INSERT INTO public.products (name, slug, description, price, compare_price, category, images, sizes, colors, in_stock, stock_quantity, is_featured, rating, review_count)
VALUES
    ('High Waist Trousers', 'high-waist-trousers', 'Tailored high-waist trousers for a polished look. Office-ready and comfortable.', 2800, NULL, 'bottoms', ARRAY['👖'], ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['Black', 'Beige', 'Navy'], true, 45, true, 4.6, 18),

    ('Pleated Midi Skirt', 'pleated-midi-skirt', 'Elegant pleated midi skirt that moves beautifully. Versatile piece for any wardrobe.', 1900, NULL, 'bottoms', ARRAY['👗'], ARRAY['XS', 'S', 'M', 'L'], ARRAY['Black', 'Burgundy', 'Forest Green'], true, 28, false, 4.4, 7),

    ('Wide Leg Pants', 'wide-leg-pants', 'Comfortable wide leg pants with a modern silhouette. Perfect for casual or office wear.', 3200, NULL, 'bottoms', ARRAY['👖'], ARRAY['S', 'M', 'L', 'XL'], ARRAY['Cream', 'Black', 'Gray'], true, 22, true, 4.8, 11);

-- Sets
INSERT INTO public.products (name, slug, description, price, compare_price, category, images, sizes, colors, in_stock, stock_quantity, is_new, is_featured, rating, review_count)
VALUES
    ('Chic Co-ord Set', 'chic-co-ord-set', 'Matching two-piece set with crop top and high-waist skirt. Effortless style.', 5200, NULL, 'sets', ARRAY['🧥'], ARRAY['XS', 'S', 'M', 'L'], ARRAY['Purple', 'Black', 'Green'], true, 18, true, true, 4.9, 22),

    ('Blazer Set', 'blazer-set', 'Sophisticated blazer and trouser set for power dressing. Tailored fit.', 6800, 8500, 'sets', ARRAY['🧥'], ARRAY['S', 'M', 'L'], ARRAY['Black', 'Navy', 'Gray'], true, 12, false, true, 4.9, 10),

    ('Jumpsuit', 'jumpsuit', 'Effortless one-piece jumpsuit. Dress up or down for any occasion.', 4500, NULL, 'sets', ARRAY['🧥'], ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['Black', 'Olive', 'Burgundy'], true, 25, true, false, 4.7, 14);

-- ============================================
-- NEWSLETTER SUBSCRIBERS SEED (optional)
-- ============================================
-- Uncomment to add test subscribers
-- INSERT INTO public.newsletter_subscribers (email, is_active)
-- VALUES
--   ('test1@example.com', true),
--   ('test2@example.com', true);

-- ============================================
-- ORDER SEED DATA (for testing)
-- ============================================
-- Uncomment after creating a user
-- INSERT INTO public.orders (
--   order_number, user_id, status, payment_status, subtotal, delivery_fee, total,
--   delivery_method, customer_name, customer_email, customer_phone
-- )
-- VALUES (
--   'ORD-2025-001', (SELECT id FROM public.profiles LIMIT 1), 'delivered', 'paid',
--   3500, 300, 3800, 'delivery',
--   'Test Customer', 'test@example.com', '+254700000000'
-- );

-- ============================================
-- REVIEWS SEED DATA
-- ============================================
-- Uncomment after creating users
-- INSERT INTO public.reviews (product_id, user_id, rating, title, comment, is_verified)
-- SELECT 
--   p.id,
--   (SELECT id FROM public.profiles WHERE role = 'customer' LIMIT 1),
--   5,
--   'Absolutely love it!',
--   'The quality is amazing and it fits perfectly. Will definitely buy again.',
--   true
-- FROM public.products p
-- WHERE p.name = 'Floral Midi Dress'
-- LIMIT 1;

-- ============================================
-- UPDATE PRODUCT RATINGS BASED ON REVIEWS
-- ============================================
-- This would be handled by a trigger in production
-- UPDATE public.products SET rating = 4.8, review_count = 12 WHERE name = 'Floral Midi Dress';
-- UPDATE public.products SET rating = 4.9, review_count = 8 WHERE name = 'Silk Maxi Dress';
-- UPDATE public.products SET rating = 4.5, review_count = 23 WHERE name = 'Linen Crop Top';
-- UPDATE public.products SET rating = 4.7, review_count = 14 WHERE name = 'Silk Blouse';
-- UPDATE public.products SET rating = 4.9, review_count = 22 WHERE name = 'Chic Co-ord Set';
-- UPDATE public.products SET rating = 4.9, review_count = 10 WHERE name = 'Blazer Set';
-- UPDATE public.products SET rating = 4.8, review_count = 11 WHERE name = 'Wide Leg Pants';

-- ============================================
-- HELPER FUNCTION TO GENERATE ORDER NUMBER
-- ============================================
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $$
DECLARE
year TEXT;
month TEXT;
  seq INTEGER;
  order_num TEXT;
BEGIN
year := TO_CHAR(CURRENT_DATE, 'YYYY');
month := TO_CHAR(CURRENT_DATE, 'MM');

SELECT COALESCE(MAX(CAST(SPLIT_PART(order_number, '-', 4) AS INTEGER)), 0) + 1
INTO seq
FROM public.orders
WHERE order_number LIKE 'ORD-' || year || '-' || month || '-%';

order_num := 'ORD-' || year || '-' || month || '-' || LPAD(seq::TEXT, 4, '0');

RETURN order_num;
END;
$$ LANGUAGE plpgsql;
   