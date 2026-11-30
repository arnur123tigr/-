import asyncio,ssl,edge_tts, edge_tts.communicate as ec,time
ec.SSL_CTX=ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
for i in range(25):
  try: asyncio.run(edge_tts.Communicate('Почему одна из самых маленьких стран Европы владеет островом?','ru-RU-DmitryNeural').save('/tmp/claude-0/t.mp3')); print('ok',i,time.strftime('%H:%M'),flush=True); break
  except Exception as e: print('fail',i,time.strftime('%H:%M'),flush=True)
  time.sleep(60)
