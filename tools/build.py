"""Rebuild the offline reader bundle from all Markdown sources; Python stdlib only."""
from collections import Counter
from pathlib import Path
import json,re,hashlib
ROOT=Path(__file__).resolve().parents[1]
TITLES=['Nền tảng & kiến trúc','ER · Thực thể và quan hệ','EER · Kế thừa và phân loại','Relational mapping','Đại số quan hệ','SQL từ cơ bản đến nâng cao','FD & Chuẩn hóa','Storage & Indexing']
GUIDES=['01-foundations','02-er','03-eer','04-mapping','05-algebra','06-sql','07-normalization','08-storage']

def headings(text):
    fenced=False
    result=[]
    for line in text.splitlines():
        if line.startswith('```'):
            fenced=not fenced
        if not fenced and re.match(r'^#{1,6} ',line):
            result.append(line)
    return result

def sections(text):
    # Split at H2 outside fenced code. Preserve every source character.
    result=[];start=0;pos=0;fenced=False
    for line in text.splitlines(keepends=True):
        if line.startswith('```'):fenced=not fenced
        if not fenced and line.startswith('## '):
            if pos>start:result.append(text[start:pos])
            start=pos
        pos+=len(line)
    if start<len(text):result.append(text[start:])
    return result

def study_content(pages):
    directory = ROOT / 'lessons' / 'hk261'
    study = json.loads((directory / 'curriculum.json').read_text(encoding='utf-8'))
    study['mock'] = json.loads((directory / 'questions.json').read_text(encoding='utf-8'))
    study['checkpoints'] = json.loads((directory / 'checkpoints.json').read_text(encoding='utf-8'))
    expected = {lesson['id']: lesson['questions'] for lesson in study['lessons']}
    assert len(expected) == len(study['lessons']) == 14
    assert Counter(q['topic'] for q in study['mock']) == expected
    assert Counter(q['topic'] for q in study['checkpoints']) == {topic: 1 for topic in expected}
    questions = study['mock'] + study['checkpoints']
    assert len({q['id'] for q in questions}) == len(questions)
    for question in questions:
        assert len(set(question['choices'])) == 4 and question['answer'] in range(4), question['id']
        assert question['explanation'].strip(), question['id']
    for lesson in study['lessons']:
        path = directory / (lesson['id'] + '.md')
        pages.append({
            'id': 'hk-' + lesson['id'], 'title': lesson['title'], 'group': 'hk261',
            'kind': 'guide', 'studyTopic': lesson['id'], 'file': path.relative_to(ROOT).as_posix(),
            'markdown': path.read_text(encoding='utf-8'),
        })
    path = directory / 'revision.md'
    pages.append({
        'id': 'hk-revision', 'title': 'Ôn thi HK261 & chuẩn bị 2 tờ A4',
        'group': 'hk261', 'kind': 'guide', 'file': path.relative_to(ROOT).as_posix(),
        'markdown': path.read_text(encoding='utf-8'),
    })
    return study

def main():
    from sync_practice import main as sync_practice
    sync_practice()
    pages=[];groups=[]
    for i in range(1,10):
        group=f'c{i}' if i<9 else 'final'
        name=f'DB-Chapter{i}.md' if i<9 else 'DB-Final.md'
        source=(ROOT/'materials'/name).read_text(encoding='utf-8')
        chunks=sections(source)
        assert ''.join(chunks)==source, name
        groups.append({'id':group,'title':TITLES[i-1] if i<9 else 'Tổng ôn · DB-Final','file':name,'guide':f'guide-{i}' if i<9 else 'guide-final','sourcePages':len(chunks)})
        for j,chunk in enumerate(chunks):
            display=chunk.replace('D# Chương 1:','# Chương 1:',1) if i==1 and j==0 else chunk
            hs=headings(display);title=re.sub(r'^#+\s*','',hs[0]) if hs else 'Giới thiệu và xuất xứ'
            # Source H1 may dominate long Final sections; use earliest actual heading.
            pages.append({'id':f'{group}-{j:02}','group':group,'kind':'source','title':title,'markdown':display,'file':f'materials/{name}','section':j})
        if i<9:
            file=ROOT/'lessons'/f'{GUIDES[i-1]}.md'
            pages.append({'id':f'guide-{i}','group':group,'kind':'guide','title':TITLES[i-1],'markdown':file.read_text(encoding='utf-8'),'file':file.relative_to(ROOT).as_posix()})
    extra=[('guide-final','final','Ôn cuối kỳ & lộ trình','lessons/10-exam-roadmap.md'),('guide-advanced','final','Security & Advanced topics','lessons/09-security-advanced.md'),('editorial','info','Chú giải & nguồn đối chiếu','lessons/11-corrections-and-sources.md')]
    extra += [(f'lab-{i+1}','labs',f.name.split('-',1)[1].removesuffix('.md').replace('-',' ').title(),f.relative_to(ROOT).as_posix()) for i,f in enumerate(sorted((ROOT/'labs').glob('*.md')))]
    for id,group,title,file in extra:
        content=(ROOT/file).read_text(encoding='utf-8')
        title=re.sub(r'^#\s*','',content.splitlines()[0])
        pages.append(dict(id=id,group=group,kind='guide',title=title,markdown=content,file=file))
    course=json.loads((ROOT/'lessons/sql/course.json').read_text(encoding='utf-8'))
    for module in course:
        pages.append(dict(**module,group='c6',kind='guide',course=True,
                          markdown=(ROOT/module['file']).read_text(encoding='utf-8')))
    setup='sql/sqlserver/README.md'
    pages.append(dict(id='sql-server-setup',group='c6',kind='guide',title='Thực hành SQL Server trên máy của bạn',
                      file=setup,markdown=(ROOT/setup).read_text(encoding='utf-8')))
    study = study_content(pages)
    from sql_course import course_examples
    manifest=json.loads((ROOT/'materials/manifest.json').read_text(encoding='utf-8'))
    for m in manifest:
        assert hashlib.sha256((ROOT/'materials'/m['file']).read_bytes()).hexdigest()==m['sha256'],'Original source changed'
    fixtures={name: '\n'.join((ROOT/'sql'/f'{name}-{part}.sql').read_text(encoding='utf-8') for part in ['schema','seed']) for name in ['company','anime']}
    bundle={'fixtures':fixtures,'pages':pages,'groups':groups,'manifest':manifest,'quiz':json.loads((ROOT/'docs/quiz.json').read_text(encoding='utf-8')),'sql':json.loads((ROOT/'sql/exercises.json').read_text(encoding='utf-8')),
            'sqlCourse':course,'sqlCourseExamples':course_examples(),'study':study,
            'downloads':[f.relative_to(ROOT).as_posix() for f in sorted((ROOT/'sql/sqlserver').glob('*.sql'))]+['materials/sql-slides-manifest.json']}
    (ROOT/'docs/content.js').write_text('window.DB_CONTENT = '+json.dumps(bundle,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8',newline='\n')
    # Machine-readable coverage: every imported H2 section is reachable in the reader.
    slides=json.loads((ROOT/'materials/sql-slides-manifest.json').read_text(encoding='utf-8'))
    coverage={'sources':len(manifest),'source_lines':sum(x['lines'] for x in manifest),'source_characters':sum(x['characters'] for x in manifest),'source_sections':sum(x['kind']=='source' for x in pages),'learning_pages':sum(x['kind']=='guide' for x in pages),'quiz_questions':len(bundle['quiz']),'sql_exercises':len(bundle['sql']),
              'sql_course_lessons':len(course),'sql_course_examples':len(bundle['sqlCourseExamples']),'sql_slide_sources':len(slides),'sql_slides_mapped':sum(d['slide_count'] for d in slides),
              'pages':[{'id':p['id'],'file':p['file'],'title':p['title']} for p in pages]}
    (ROOT/'docs/coverage.json').write_text(json.dumps(coverage,ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
    print({k:v for k,v in coverage.items() if k!='pages'})
if __name__=='__main__':main()
