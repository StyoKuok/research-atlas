import json,re,unittest
from pathlib import Path
D=json.loads((Path(__file__).resolve().parents[1]/'data/atlas.json').read_text(encoding='utf8'))
class AtlasData(unittest.TestCase):
 def test_unique_and_resolved(self):
  nodes={n['id'] for n in D['nodes']};self.assertEqual(len(nodes),len(D['nodes']))
  self.assertEqual(len({p['id'] for p in D['papers']}),len(D['papers']))
  for n in D['nodes']:
   self.assertTrue(n['title']);self.assertTrue(n['summary'])
   if n.get('parent'):self.assertIn(n['parent'],nodes)
   for r in n['refs']:self.assertIn(r,D['sources'])
  for e in D['edges']:
   self.assertIn(e['source'],nodes);self.assertIn(e['target'],nodes);self.assertTrue(e['why'])
  for c in D['chapters']:
   self.assertIn(c['focus'],nodes)
   for n in c['nodes']:self.assertIn(n,nodes)
 def test_papers_have_analysis(self):
  self.assertGreaterEqual(len(D['papers']),100)
  for p in D['papers']:
   self.assertTrue(p['method'],p['id']);self.assertTrue(p['implication'],p['id']);self.assertTrue(p['scope']);self.assertTrue(p['url'].startswith('https://'))
  for d in D['directions']:
   self.assertTrue(d['tension']);self.assertTrue(d['test']);self.assertGreater(len(d['papers']),0)
 def test_no_private_paths(self):
  raw=json.dumps(D)
  for pattern in [r'[A-Za-z]:\\',r'file://',r'github.com/StyoKuok/rlmatamaggym',r'PDL_recons_paper',r'experience\.txt',r'local_fulltext']:
   self.assertIsNone(re.search(pattern,raw),pattern)
 def test_coauthors_are_grounded(self):
  nm={n['id']:n for n in D['nodes']};pm={p['id']:p for p in D['papers']}
  for e in D['edges']:
   if e['kind']=='coauthor':self.assertIn(nm[e['source']]['title'].lower(),[a.lower() for a in pm[e['target']]['authors']])
 def test_english_paper_analysis(self):
  for p in D['papers']:
   for field in ['title','method','implication','scope','limits','abstract','reference']:
    self.assertIsNone(re.search(r'[\u4e00-\u9fff]',p.get(field,'')),(p['id'],field))
   self.assertTrue(p['reference']);self.assertTrue(p['sourceType'])
 def test_journey_layers(self):
  journeys=json.loads((Path(__file__).resolve().parents[1]/'data/journeys.json').read_text(encoding='utf8'))
  nodes={n['id'] for n in D['nodes']};self.assertEqual(len(journeys),3)
  for journey in journeys:
   self.assertEqual(len(journey['steps']),5)
   for step in journey['steps']:
    self.assertIn(step['focus'],step['nodes'])
    for node in step['nodes']:self.assertIn(node,nodes)
if __name__=='__main__':unittest.main()
