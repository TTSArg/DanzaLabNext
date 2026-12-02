ALTER TABLE public.bitacora_comments
  ADD COLUMN IF NOT EXISTS status text;

UPDATE public.bitacora_comments
SET status = 'approved'
WHERE status IS NULL;

ALTER TABLE public.bitacora_comments
  ALTER COLUMN status SET DEFAULT 'pending',
  ALTER COLUMN status SET NOT NULL;

ALTER TABLE public.bitacora_comments
  DROP CONSTRAINT IF EXISTS bitacora_comments_status_check;

ALTER TABLE public.bitacora_comments
  ADD CONSTRAINT bitacora_comments_status_check
  CHECK (status IN ('pending', 'approved', 'rejected'));

GRANT SELECT, INSERT ON public.bitacora_comments TO anon, authenticated;
GRANT UPDATE (status) ON public.bitacora_comments TO authenticated;

DROP POLICY IF EXISTS "Public can read bitacora comments"
  ON public.bitacora_comments;

DROP POLICY IF EXISTS "Public can read approved bitacora comments"
  ON public.bitacora_comments;

CREATE POLICY "Public can read approved bitacora comments"
  ON public.bitacora_comments
  FOR SELECT
  TO anon, authenticated
  USING (status = 'approved' OR public.is_bitacora_admin());

DROP POLICY IF EXISTS "Public can add bitacora comments"
  ON public.bitacora_comments;

CREATE POLICY "Public can add bitacora comments"
  ON public.bitacora_comments
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'pending'
    AND slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'
    AND char_length(slug) <= 100
    AND char_length(btrim(name)) BETWEEN 1 AND 80
    AND char_length(btrim(body)) BETWEEN 1 AND 2000
  );

DROP POLICY IF EXISTS "Admins can moderate bitacora comments"
  ON public.bitacora_comments;

CREATE POLICY "Admins can moderate bitacora comments"
  ON public.bitacora_comments
  FOR UPDATE
  TO authenticated
  USING (public.is_bitacora_admin())
  WITH CHECK (public.is_bitacora_admin());
