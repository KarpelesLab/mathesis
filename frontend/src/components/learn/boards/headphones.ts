import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'headphones',
  title: t('Noise-cancelling headphones', 'Le casque à réduction de bruit', 'ノイズキャンセリングのしくみ'),
  subtitle: t(
    'How can a tiny speaker make a noisy train ride quieter by adding sound?',
    'Comment un petit haut-parleur peut-il atténuer le grondement du train en ajoutant du son ?',
    '音を足すだけで、電車の中をどうして静かにできるのでしょうか。',
  ),
  applicationOf: ['waves', 'complex', 'convolution'],
  lessons: [
    {
      id: 'pressure',
      title: t('What reaches your ear?', 'Qu’est-ce qui arrive à l’oreille ?', '耳に届くのは何？'),
      references: ['Plot', 'Sin'],
      expression: 'Plot[{Sin[Pi*t/5],-Sin[Pi*t/5],0},{t,0,20}]',
      steps: [
        {
          heading: t('A hum on the way home', 'Un bourdonnement sur le trajet', '帰りの電車の低い音'),
          body: t(
            'You put on your headphones. A little of the train’s low hum still gets through the cushions. Switch on noise cancellation and the hum fades. The train is running just as fast. What changed in the tiny pocket of air next to your ear?',
            'Vous mettez votre casque. Un peu du grondement du train traverse encore les coussinets. Activez la réduction de bruit et le grondement s’atténue. Le train roule toujours aussi vite. Qu’est-ce qui a changé dans la petite poche d’air près de votre oreille ?',
            'ヘッドホンをつけても、電車の低いうなりがパッドを通して少し聞こえます。ノイズキャンセリングを入れると音が弱まります。電車の速さは同じです。耳のすぐそばの小さな空間で何が変わったのでしょうか。',
          ),
          animated: true,
        },
        {
          heading: t('Watch a little air move', 'Observer l’air de près', '空気の動きを見る'),
          body: t(
            'Sound makes the air particles jiggle back and forth. Where they bunch up, pressure rises above its usual level. Where they spread out, it falls below. Our gauge reads zero at the usual pressure. The motion here is slowed down and exaggerated.',
            'Le son fait osciller les particules d’air. Là où elles se resserrent, la pression dépasse son niveau habituel. Là où elles s’écartent, elle descend. Notre indicateur marque zéro à la pression habituelle. On ralentit et on amplifie le mouvement pour le voir.',
            '音で空気の粒が前後に揺れます。粒が集まるところでは圧力が普段より高くなり、離れるところでは低くなります。普段の圧力を目盛りの 0 とします。動きは見やすいようにゆっくり、大きく描いてあります。',
          ),
          animated: true,
        },
        {
          heading: t('Draw what the gauge reads', 'Tracer la pression mesurée', '圧力の記録を線にする'),
          body: t(
            'Let time run to the right. Each rise and dip draws one wave. Pick out one steady part of the hum that repeats 100 times a second. That is 100 hertz. One wave takes 10 milliseconds, ten thousandths of a second.',
            'Faisons passer le temps vers la droite. Chaque montée suivie d’un creux dessine une onde. Isolons un son régulier qui se répète 100 fois par seconde. C’est une fréquence de 100 hertz. Une onde dure 10 millisecondes, soit dix millièmes de seconde.',
            '右へ進むほど時間がたつように記録します。山と谷が一つずつで波 1 回です。うなりの中から 1 秒に 100 回繰り返す音を取り出します。これが 100 ヘルツです。波 1 回は 10 ミリ秒、つまり 0.01 秒です。',
          ),
          formula: '1\\,000\\ \\mathrm{ms}\\div100=10\\ \\mathrm{ms}',
          animated: true,
        },
        {
          heading: t('Add the opposite pressure', 'Ajouter la variation opposée', '逆向きの変化を足す'),
          body: t(
            'A microphone picks up the hum. The speaker tries to lower the pressure just as much as the hum raises it, and vice versa. At your ear the small changes add. When the two traces mirror each other perfectly, the gold line stays at zero. That one tone disappears here.',
            'Un micro capte le grondement. Le haut-parleur tente de faire baisser la pression autant que le grondement la fait monter, et inversement. À l’oreille, les petites variations s’ajoutent. Si les tracés sont parfaitement opposés, la ligne dorée reste à zéro. Ce son disparaît à cet endroit.',
            'マイクがうなりを拾います。音で圧力が上がるときは同じだけ下げ、下がるときは同じだけ上げるようにスピーカーを動かします。耳の位置で小さな圧力の変化が足し合わさります。二つの波がぴったり逆なら金色の線は 0 のまま。ここではこの音が消えます。',
          ),
          formula: '(+1)+(-1)=0',
          animated: true,
        },
      ],
    },
    {
      id: 'turns',
      title: t(
        'Keep the timing in one arrow',
        'Retenir le rythme avec une flèche',
        '矢印 1 本にタイミングを込める',
      ),
      references: ['Abs', 'I', 'Sin'],
      expression: '{Abs[3+4*I],(3+4*I)+(-3-4*I)}',
      steps: [
        {
          heading: t('Build a clock for the hum', 'Une horloge pour le son', '音の時計を作る'),
          body: t(
            'The speaker must keep up through every rise and dip. Make a clock that turns once per wave. Start the hand pointing right, then turn it toward the top. Follow only the height of its tip. That height draws the same wave as the pressure gauge.',
            'Le haut-parleur doit suivre chaque montée et chaque creux. Fabriquons une horloge qui fait un tour par onde. L’aiguille part vers la droite puis monte. Suivez seulement la hauteur de sa pointe. Elle dessine la même onde que notre indicateur de pression.',
            'スピーカーは山も谷も追い続けなければなりません。そこで波 1 回につき 1 周する時計を作ります。針は右向きから始めて上へ回します。先端の高さだけを追うと、圧力計と同じ波を描きます。',
          ),
          animated: true,
        },
        {
          heading: t('Put a second hand opposite', 'Une deuxième aiguille en face', '反対側にもう 1 本'),
          body: t(
            'Give the speaker an equally long hand, always half a turn away. Whenever one tip is above the middle, the other is just as far below. The position within a turn is called phase. A half-turn difference is exactly what this tone needs.',
            'Donnons au haut-parleur une aiguille de même longueur, décalée d’un demi-tour. Quand l’une est au-dessus du centre, l’autre est à la même distance en dessous. La position dans le tour s’appelle la phase. Un demi-tour d’écart convient exactement à ce son.',
            'スピーカーにも同じ長さの針をつけ、いつも半周ずらします。片方の先が中心より上なら、もう片方は同じだけ下です。1 周の中のどの位置かを位相といいます。この音を消すには半周のずれがぴったりです。',
          ),
          animated: true,
        },
        {
          heading: t('Give the arrow an address', 'Donner une adresse à la flèche', '矢印の先に住所をつける'),
          body: t(
            'Freeze the clock. Choose grid squares so the hand is five steps long. The pink tip is three steps right and four up. Write 3 + 4i, where i marks a step upward. This is a complex number. It stores both the length of the arrow and where it points. The height alone would lose which way it is about to move.',
            'Arrêtons l’horloge. Traçons un quadrillage où l’aiguille mesure cinq pas. La pointe rose est à trois pas à droite et quatre en haut. Écrivons 3 + 4i, où i marque un pas vers le haut. Ce nombre complexe garde à la fois la longueur et la direction de la flèche. La hauteur seule ne dit pas dans quel sens elle va évoluer.',
            '時計を止め、針の長さが 5 目盛りになるように方眼を重ねます。ピンクの矢印の先は右に 3、上に 4。上向きの 1 歩を i として 3 + 4i と書きます。これが複素数です。矢印の長さと向きが両方入っています。高さだけでは、この先上がるのか下がるのか分かりません。',
          ),
          note: t(
            'A tip at the same height on the left would be moving down. The rightward part tells us the pressure is rising here.',
            'À la même hauteur à gauche, la pointe descendrait. Ici, sa position à droite indique que la pression monte.',
            '同じ高さでも、左側なら先端は下がっていきます。今は右側なので、圧力は上昇中だと分かります。',
          ),
          formula: 'z=3+4i,\\quad \\vert z\\vert=5',
        },
        {
          heading: t('Walk back to the start', 'Revenir au point de départ', '出発点に戻る'),
          body: t(
            'Move the green arrow so it starts at the pink tip. Walk three steps left and four down. You land at the center. This is how we add complex numbers. For two waves turning at the same speed, their starting arrows are called phasors. A sum of zero stays zero as they turn together.',
            'Plaçons le départ de la flèche verte à la pointe rose. Trois pas à gauche et quatre en bas ramènent au centre. C’est l’addition des nombres complexes. Pour deux ondes de même fréquence, ces flèches de départ s’appellent des phaseurs. Si leur somme vaut zéro, elle le reste pendant la rotation.',
            '緑の矢印の根元をピンクの先端に移します。左に 3、下に 4 進むと中心に戻ります。これが複素数の足し算です。同じ速さで回る二つの波を表す初めの矢印をフェーザといいます。一緒に回るので、和が 0 ならずっと 0 のままです。',
          ),
          formula: '(3+4i)+(-3-4i)=0',
        },
      ],
    },
    {
      id: 'delay',
      title: t('What if the speaker is late?', 'Et si le son arrive en retard ?', 'ほんの少し遅れたら？'),
      references: ['Plot', 'Sin', 'Pi'],
      expression: 'Plot[{Sin[Pi*t/5]-Sin[Pi*(t-1)/5],Sin[Pi*t]-Sin[Pi*(t-1)]},{t,0,10}]',
      steps: [
        {
          heading: t('Miss by one millisecond', 'Une milliseconde de retard', '1 ミリ秒の遅れ'),
          body: t(
            'Suppose the cancelling sound reaches the ear one millisecond late. Shift the green wave one tick to the right. The hum takes ten ticks per turn, so the speaker falls behind by a tenth of a turn. A full turn has 360 degrees. We missed by 36.',
            'Supposons que le son correcteur arrive à l’oreille avec une milliseconde de retard. Décalons l’onde verte d’une graduation vers la droite. Le grondement fait un tour en dix graduations. Le retard vaut donc un dixième de tour. Sur les 360 degrés d’un tour, cela fait 36 degrés.',
            '打ち消す音が耳に 1 ミリ秒遅く届くとします。緑の波を右に 1 目盛りずらします。うなりは 10 目盛りで 1 周なので、針は 1 周の 10 分の 1 遅れます。1 周は 360 度。ずれは 36 度です。',
          ),
          formula: '\\frac{1}{10}\\times360^\\circ=36^\\circ',
        },
        {
          heading: t('Measure the leftover', 'Mesurer ce qui reste', '残った音を測る'),
          body: t(
            'Walk along the arrows again. The green tip misses the center. The gold arrow from the center to that tip measures what remains. It is about 62% as long as the original. That compares peak pressure changes. Perceived loudness has its own scale.',
            'Suivons les flèches à nouveau. La pointe verte manque le centre. La flèche dorée qui relie le centre à cette pointe mesure ce qui reste. Elle vaut environ 62 % de la longueur initiale. On compare ici les variations maximales de pression. Le volume perçu suit sa propre échelle.',
            'もう一度矢印をたどります。緑の先端は中心からずれます。中心からそこまでの金色の矢印が残る音を表し、長さは元の約 62% です。ここで比べたのは圧力変化の最大の大きさです。耳で感じる音の大きさには別の尺度があります。',
          ),
          note: t(
            'To read 62%, imagine a ruler that marks the original arrow as 100 units. The gap between the two ends measures about 62 of those units.',
            'Sur une règle où la flèche de départ mesure 100 unités, l’écart entre le départ et l’arrivée en mesure environ 62.',
            '元の矢印の長さを 100 目盛りとする物差しを考えます。出発点から終点までのすき間は約 62 目盛りです。',
          ),
        },
        {
          heading: t(
            'The same delay can double a tone',
            'Le même retard peut doubler l’amplitude',
            '同じ遅れで振幅が 2 倍にもなる',
          ),
          body: t(
            'Try a higher tone at 500 hertz. Each turn takes only two milliseconds. One millisecond of delay now costs half a turn. That undoes the half-turn we wanted. The arrows point the same way, doubling the peak pressure change in this simple model.',
            'Prenons un son plus aigu de 500 hertz. Un tour ne dure que deux millisecondes. Le même retard coûte maintenant un demi-tour. Il annule le décalage voulu. Les flèches pointent dans le même sens et la variation maximale de pression double dans notre modèle.',
            'もっと高い 500 ヘルツの音では、1 周にかかるのはわずか 2 ミリ秒です。1 ミリ秒の遅れは今度は半周。せっかくつけた半周のずれが消えます。このモデルでは矢印が同じ向きになり、圧力の変化の幅が 2 倍になります。',
          ),
          formula: '1\\,000\\ \\mathrm{ms}\\div500=2\\ \\mathrm{ms}',
        },
        {
          heading: t('Get ahead of the hum', 'Prendre de l’avance sur le bruit', 'うなりを先読みする'),
          body: t(
            'Return to the train. A steady hum repeats, so its next crest is predictable. Sending the opposite wave a little early can compensate for the delay. A sudden clack gives far less warning. This helps explain why you may still hear the wheels knock even when the low hum fades.',
            'Revenons au train. Le grondement se répète, ce qui permet de prévoir la prochaine crête. Envoyer l’onde opposée un peu en avance peut compenser le retard. Un claquement soudain laisse beaucoup moins de temps. Voilà pourquoi on peut encore entendre les roues cogner quand le grondement s’estompe.',
            '電車に戻りましょう。一定のうなりは繰り返すので、次の山を予測できます。逆の波を少し早く送れば遅れを補えます。突然のガタンという音は予測しにくいものです。低いうなりが薄れても車輪の音が残る理由の一つです。',
          ),
          animated: true,
        },
      ],
    },
  ],
} satisfies Course
