import sys
p=sys.argv[1]; s=open(p).read()
s=s.replace("S = S.split('Хочешь больше')[0]","import os\nfor _m in ['Сохрани, чтобы','Такие темы любят','Отправь другу','Запомни три цифры','Подпишись, чтобы','Проверь себя']: S = S.split(_m)[0]")
old="chunks = []; cur = []"
new='''DISP = json.load(open('disp.json')) if os.path.exists('disp.json') else {}
for ph, rep in DISP.items():
    pw = [norm(x) for x in ph.split()]; n = len(pw); i = 0
    while i + n <= len(SW):
        if [norm(x) for x in SW[i:i + n]] == pw:
            tail_p = SW[i + n - 1][len(SW[i + n - 1].rstrip(',.?:!;»')):]
            SW[i:i + n] = [rep + tail_p]; T[i:i + n] = [T[i]]; E[i:i + n] = [E[i + n - 1]]
        i += 1
chunks = []; cur = []'''
assert old in s; s=s.replace(old,new,1); open(p,'w').write(s)
