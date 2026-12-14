SELECT window(zaman, '5 minutes').start AS pencere,
       durak,
       count(*) AS gecis
--FROM (SELECT DISTINCT olay_id, durak, zaman
--      FROM gecisler WATERMARK zaman DELAY OF INTERVAL 5 MINUTES)
--WHERE durak IN ('TAKSIM', 'SISLI')
--GROUP BY window(zaman, '5 minutes'), durak;

FROM (SELECT olay_id, durak, zaman
      FROM gecisler WATERMARK zaman DELAY OF INTERVAL 15 MINUTES)
WHERE durak IN ('TAKSIM', 'SISLI')
GROUP BY window(zaman, '5 minutes'), durak;