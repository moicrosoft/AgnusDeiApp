-- agregar columna familia cromatica en la tabla de colores
--
ALTER TABLE public.colors
ADD COLUMN family VARCHAR(20) NOT NULL;
