/* ============================================================================
   COMPUTER GRAPHICS — FINAL EXAM STUDY ENGINE & FULL 96-QUESTION TEST BANK
   Gazette Design System Compatible | Multi-Wave Theme | Interactive Practice
   Source: test_bank-1.pdf (Q01–Q96 verbatim) + 4 CMU 15-462/662 Lectures
   ============================================================================ */

(function () {
  'use strict';

  const THEME_KEY = 'cg_gazette_theme_v1';
  const PROGRESS_KEY = 'cg_testbank_progress_v1';

  /* -------------------------------------------------------------------------
     1. HELPER: FORMAT 3x3 MATRICES FOR Q04
     ------------------------------------------------------------------------- */
  function mat3(rows) {
    return (
      '<span class="cg-mat" aria-label="3 by 3 matrix">' +
      rows
        .map(
          (r) =>
            '<span class="cg-mat-row">' +
            r.map((c) => '<span class="cg-mat-cell">' + c + '</span>').join('') +
            '</span>'
        )
        .join('') +
      '</span>'
    );
  }

  /* -------------------------------------------------------------------------
     2. COMPLETE VERBATIM TEST BANK — ALL 96 ORIGINAL QUESTIONS (Q01–Q96)
     Zero invented questions. Zero rewritten stems. Zero omitted questions.
     All 96 have official answers printed in test_bank-1.pdf.
     ------------------------------------------------------------------------- */
  const CG_TEST_BANK = [
    {
      id: 'Q01', num: 1, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 46', type: 'MCQ',
      concept: 'Raster Display & Pixels',
      stem: 'Each pixel in a raster display can take on:',
      options: [
        { key: 'A', text: 'Only black or white' },
        { key: 'B', text: 'Only a position, not a color' },
        { key: 'C', text: 'Only one fixed color shared by all pixels' },
        { key: 'D', text: 'A unique color value' }
      ],
      ans: 'D',
      officialExp: '',
      arExp: 'في شاشة الـ Raster Display، الصورة عبارة عن شبكة 2D من البيكسلات، وكل بيكسل مستقل بياخد قيمة لون فريدة خاصة بيه (unique color value) مش لون واحد مشترك ولا أبيض وأسود بس (Lecture 1 — Slide 46).'
    },
    {
      id: 'Q02', num: 2, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slides 39–43', type: 'MCQ',
      concept: 'Linear vs Affine Functions',
      stem: 'Which of the following functions ℝ → ℝ is linear?',
      options: [
        { key: 'A', text: 'f(x) = 3x + 1' },
        { key: 'B', text: 'f(x) = x²' },
        { key: 'C', text: 'f(x) = 3x' },
        { key: 'D', text: 'f(x) = |x| + 1' }
      ],
      ans: 'C',
      officialExp: '',
      arExp: 'الدالة الخطية لازم تحقق f(0)=0 وتحافظ على الجمع والضرب في ثابت. الدالة f(x)=3x+1 اسمها Affine مش Linear لأن فيها +1 (بتحرك الصفر)، و x² تربيعية مش خطية، و |x|+1 فيها إزاحة وقيمة مطلقة. الوحيدة الخطية هي f(x) = 3x (Lecture 2 — Slides 39–43).'
    },
    {
      id: 'Q03', num: 3, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 40', type: 'TF',
      concept: 'Definition of a Linear Map',
      stem: 'A map f is linear if f(u + v) = f(u) + f(v) and f(au) = af(u).',
      options: [
        { key: 'True', text: 'True' },
        { key: 'False', text: 'False' }
      ],
      ans: 'True',
      officialExp: '',
      arExp: 'ده التعريف الجبري الدقيق للدالة الخطية (Linear Map) في المحاضرة التانية: الحفاظ على الجمع f(u+v)=f(u)+f(v) والحفاظ على الضرب في ثابت f(au)=af(u) (Lecture 2 — Slide 40).'
    },
    {
      id: 'Q04', num: 4, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slide 13', type: 'MCQ',
      concept: '3D Rotation Matrix about x₁',
      stem: 'Which matrix rotates 3D column vectors by θ about the x₁-axis for every angle θ, as on slide 13? Use c = cos θ and s = sin θ.',
      options: [
        { key: 'A', html: mat3([['1', '0', '0'], ['0', 'c', '−s'], ['0', 's', 'c']]) },
        { key: 'B', html: mat3([['c', '−s', '0'], ['s', 'c', '0'], ['0', '0', '1']]) },
        { key: 'C', html: mat3([['1', '0', '0'], ['0', 's', 'c'], ['0', '−c', 's']]) },
        { key: 'D', html: mat3([['c', '0', 's'], ['0', '1', '0'], ['−s', '0', 'c']]) }
      ],
      ans: 'A',
      officialExp: 'The x₁ coordinate stays fixed. The positive x₂ direction rotates toward positive x₃ for small positive θ.',
      arExp: 'الدوران حول محور x₁ معناه إن الصف الأول والعمود الأول بيثبتوا الإحداثي الأول (1, 0, 0)، والجزء 2×2 اللي تحت على اليمين بيبقى مصفوفة الدوران العادية [[c, −s], [s, c]] اللي بتلف +x₂ ناحية +x₃. لاحظ إن B حول x₃، و D حول x₂ (Lecture 5 — Slide 13).'
    },
    {
      id: 'Q05', num: 5, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slide 6', type: 'MCQ',
      concept: 'Rasterization Pipeline — Composition & Depth',
      stem: 'Two covered samples are shaded correctly. Which pipeline stage uses depth to select the visible opaque sample?',
      options: [
        { key: 'A', text: 'Projection' },
        { key: 'B', text: 'Coverage sampling' },
        { key: 'C', text: 'Attribute interpolation' },
        { key: 'D', text: 'Final sample composition' }
      ],
      ans: 'D',
      officialExp: '',
      arExp: 'في المرحلة السادسة والأخيرة من الـ Rasterization Pipeline ("Combine samples into final image: depth, alpha") بنستخدم العمق (depth) عشان نختار العينة الظاهرة (الأقرب للكاميرا) للأجسام المعتمة (Lecture 3 — Slide 6).'
    },
    {
      id: 'Q06', num: 6, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slide 48', type: 'MCQ',
      concept: 'Temporal Aliasing — Wagon Wheel Effect',
      stem: 'An unmarked wheel has eight identical, evenly spaced spokes. It turns 45° between frames. How does it appear in the recording?',
      options: [
        { key: 'A', text: 'To stand still' },
        { key: 'B', text: 'To turn 45° forward' },
        { key: 'C', text: 'To turn 45° backward' },
        { key: 'D', text: 'To alternate direction' }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'العجلة فيها 8 أسلاك متطابقة ومتساوية المسافات، يعني الزاوية بين كل سلك والتاني 360° ÷ 8 = 45°. لما تلف 45° بين كل فريم والتاني، كل سلك بيروح بالضبط مكان السلك اللي بعده، فتبان في التصوير كأنها واقفة ثابتة (stand still) — وده مثال كلاسيكي على الـ Temporal Aliasing (Lecture 3 — Slide 48).'
    },
    {
      id: 'Q07', num: 7, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slide 3', type: 'MCQ',
      concept: 'Uses of Spatial Transformations',
      stem: 'Which of the following is NOT listed as a use of transformations in computer graphics?',
      options: [
        { key: 'A', text: 'Moving the camera' },
        { key: 'B', text: 'Animating an object' },
        { key: 'C', text: 'Compressing an image' },
        { key: 'D', text: 'Projecting a 3D scene' }
      ],
      ans: 'C',
      officialExp: 'Slide 3 lists camera motion, animation and projection.',
      arExp: 'السلايد رقم 3 بتعدد استخدامات التحويلات المكانية: تحريك/تشكيل الأجسام، تحريك الكاميرا، الأنيميشن، إسقاط الـ 3D لـ 2D، فرد الـ Texture، وإسقاط الظلال. ضغط الصور (Compressing an image) مش منها (Lecture 5 — Slide 3).'
    },
    {
      id: 'Q08', num: 8, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slides 18–19', type: 'MCQ',
      concept: 'Broadest Definition of Computer Graphics',
      stem: 'The broadest definition says graphics is the use of computation to turn digital information into:',
      options: [
        { key: 'A', text: 'Sensory stimuli' },
        { key: 'B', text: 'Triangles' },
        { key: 'C', text: 'Punch cards' },
        { key: 'D', text: 'Pixels only' }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'في السلايد 18، التعريف الأوسع للجرافيكس اتطور من مجرد "معلومات مرئية" لـ: "The use of computation to turn digital information into sensory stimuli" (تحويل المعلومات الرقمية لمؤثرات حسية عامة) (Lecture 1 — Slides 18–19).'
    },
    {
      id: 'Q09', num: 9, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slides 7, 9', type: 'MCQ',
      concept: 'Occlusion vs Coverage',
      stem: 'Occlusion answers:',
      options: [
        { key: 'A', text: 'Which object is closest to the camera?' },
        { key: 'B', text: 'Which texture is largest?' },
        { key: 'C', text: 'Which triangle is oldest?' },
        { key: 'D', text: 'Which pixel is blue?' }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'في مشكلة الـ Visibility عندنا سؤالين مهمين: الـ Coverage بيسأل "أنهي بيكسلات تحت المثلث؟"، والـ Occlusion (الحجب) بيسأل "أنهي جسم أقرب للكاميرا (وبيحجب اللي وراه)؟" (Lecture 3 — Slides 7, 9).'
    },
    {
      id: 'Q10', num: 10, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slides 40–41', type: 'MCQ',
      concept: 'Recognizing Linear Maps in ℝ²',
      stem: 'Which of the following maps from ℝ² to ℝ² is linear?',
      options: [
        { key: 'A', text: 'f(x, y) = (2x, x + y)' },
        { key: 'B', text: 'f(x, y) = (xy, x)' },
        { key: 'C', text: 'f(x, y) = (x + 1, y)' },
        { key: 'D', text: 'f(x, y) = (x², y)' }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'الدالة الخطية في ℝ² كل مركبة فيها لازم تكون تركيبة خطية من x و y بس (من غير ضرب متغيرات xy، من غير أسس x²، ومن غير جمع ثابت +1). بالتالي f(x, y) = (2x, x + y) هي الوحيدة الخطية (Lecture 2 — Slides 40–41).'
    },
    {
      id: 'Q11', num: 11, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 48', type: 'MCQ',
      concept: 'Orthonormal Basis Definition',
      stem: 'An orthonormal basis is made of vectors that are:',
      options: [
        { key: 'A', text: 'Unit length and mutually orthogonal' },
        { key: 'B', text: 'Orthogonal but of any length' },
        { key: 'C', text: 'Parallel and equal' },
        { key: 'D', text: 'Unit length but all parallel' }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'كلمة Orthonormal مقسومة نصين: Ortho = متعامدين على بعض (mutually orthogonal)، و Normal = طول كل واحد فيهم 1 (unit length) (Lecture 2 — Slide 48).'
    },
    {
      id: 'Q12', num: 12, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slide 13', type: 'MCQ',
      concept: '3D Rotation about x₂',
      stem: 'In a rotation about x₂, the middle row is (0, 1, 0). What is the new second coordinate?',
      options: [
        { key: 'A', text: 'x₁ sin θ' },
        { key: 'B', text: 'x₂ cos θ' },
        { key: 'C', text: 'x₂' },
        { key: 'D', text: '−x₃ sin θ' }
      ],
      ans: 'C',
      officialExp: 'The middle row selects the original second coordinate.',
      arExp: 'لما نضرب الصف الأوسط (0, 1, 0) في المتجه (x₁, x₂, x₃) بيطلع 0·x₁ + 1·x₂ + 0·x₃ = x₂. منطقي جداً لأنك بتلف حول محور x₂ فالإحداثي بتاعه مبيتغيرش (Lecture 5 — Slide 13).'
    },
    {
      id: 'Q13', num: 13, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 27', type: 'MCQ',
      concept: 'L² Norm of Functions',
      stem: 'For square-integrable real-valued functions f on [0,1], which expression gives the L² norm used in the lecture?',
      options: [
        { key: 'A', text: '∫₀¹ f(x) dx' },
        { key: 'B', text: '√( ∫₀¹ f(x)² dx )' },
        { key: 'C', text: 'The maximum value of f(x)' },
        { key: 'D', text: 'f(0) + f(1)' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'زي ما الـ Euclidean norm بياخد الجذر لمجموع المربعات، الـ L² norm للدوال على [0,1] بياخد الجذر لتكامل مربع الدالة: √(∫₀¹ f(x)² dx) (Lecture 2 — Slide 27).'
    },
    {
      id: 'Q14', num: 14, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slides 34–35', type: 'MCQ',
      concept: 'Cube Vertices & Edges',
      stem: 'For an axis-aligned cube, which pair of vertices is connected by an edge?',
      options: [
        { key: 'A', text: '(1,1,1) and (-1,-1,1)' },
        { key: 'B', text: '(1,1,1) and (1,-1,-1)' },
        { key: 'C', text: '(1,1,1) and (-1,-1,-1)' },
        { key: 'D', text: '(1,1,1) and (-1,1,1)' }
      ],
      ans: 'D',
      officialExp: 'Adjacent cube vertices differ in exactly one coordinate.',
      arExp: 'قاعدة المكعب المتحاذي مع المحاور: أي نقطتين متصلين بحرف (Edge) بيختلفوا في إحداثي واحد فقط! بين (1,1,1) و (-1,1,1) الإحداثي x بس هو اللي اتغير، أما الباقي بيختلفوا في إحداثيين (قطر وجه) أو 3 (قطر داخلي) (Lecture 1 — Slides 34–35).'
    },
    {
      id: 'Q15', num: 15, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 26', type: 'MCQ',
      concept: 'Euclidean Norm Formula',
      stem: 'The Euclidean norm of u = (u₁, …, uₙ) is:',
      options: [
        { key: 'A', text: 'The largest of u₁, …, uₙ' },
        { key: 'B', text: 'u₁² + … + uₙ² (without the square root)' },
        { key: 'C', text: '√(u₁² + … + uₙ²)' },
        { key: 'D', text: 'u₁ + … + uₙ' }
      ],
      ans: 'C',
      officialExp: '',
      arExp: 'الطول الإقليدي (Euclidean norm) لمتجه هو الجذر التربيعي لمجموع مربعات مركباته √(u₁² + … + uₙ²). خلي بالك B ده مربع الطول |u|² مش الطول نفسه (Lecture 2 — Slide 26).'
    },
    {
      id: 'Q16', num: 16, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 52', type: 'MCQ',
      concept: 'Incremental Line Rasterization Step',
      stem: 'In incremental line rasterization, each loop step increases u by 1 and v by:',
      options: [
        { key: 'A', text: '1' },
        { key: 'B', text: '1/s' },
        { key: 'C', text: 'The slope s' },
        { key: 'D', text: '0' }
      ],
      ans: 'C',
      officialExp: '',
      arExp: 'في كود رسم الخط التدريجي (Incremental line rasterization): كل لفة في اللوب u++ بتزود u بمقدار 1، والسطر v += s بيزود v بمقدار الميل s (Lecture 1 — Slide 52).'
    },
    {
      id: 'Q17', num: 17, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slides 7, 15, 17', type: 'MCQ',
      concept: 'Vector Between Two Points',
      stem: 'The vector from point A=(3,-1) to B=(-2,5) is:',
      options: [
        { key: 'A', text: '(1,4)' },
        { key: 'B', text: '(-1,6)' },
        { key: 'C', text: '(5,-6)' },
        { key: 'D', text: '(-5,6)' }
      ],
      ans: 'D',
      officialExp: 'B-A=(-2-3,5-(-1))=(-5,6).',
      arExp: 'المتجه من A إلى B دايماً بيتحسب: النهاية ناقص البداية (B − A) = (−2 − 3, 5 − (−1)) = (−5, 6) (Lecture 2 — Slides 7, 15, 17).'
    },
    {
      id: 'Q18', num: 18, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 2', type: 'MCQ',
      concept: 'Why Linear Algebra Matters in CG',
      stem: 'Which statement best describes why linear algebra matters in computer graphics?',
      options: [
        { key: 'A', text: 'It is only used to store image files' },
        { key: 'B', text: 'It is an effective bridge between geometry, physics, etc., and computation' },
        { key: 'C', text: 'It removes the need for any programming' },
        { key: 'D', text: 'It is only used to draw straight lines' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'في سلايد 2 حرفياً: الجبر الخطي مهم لأنه "effective bridge between geometry, physics, etc., and computation" — يعني الجسر اللي بيحول الهندسة والفيزياء لحسابات كمبيوتر سريعة (Lecture 2 — Slide 2).'
    },
    {
      id: 'Q19', num: 19, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 48', type: 'MCQ',
      concept: 'Orthonormal Basis Inner Product',
      stem: 'For an orthonormal basis e₁, …, eₙ, the inner product ⟨eᵢ, eⱼ⟩ equals:',
      options: [
        { key: 'A', text: '0 always' },
        { key: 'B', text: '1 if i = j, and 0 otherwise' },
        { key: 'C', text: '1 always' },
        { key: 'D', text: '0 if i = j, and 1 otherwise' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'في الـ Orthonormal basis: لو ضربت المتجه في نفسه (i = j) يديك مربّع طوله = 1² = 1، ولو ضربت متجهين مختلفين (i ≠ j) فهما متعامدين فالضرب الداخلي = 0 (Lecture 2 — Slide 48).'
    },
    {
      id: 'Q20', num: 20, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slides 18, 40', type: 'TF',
      concept: 'Ambiguity of Sampling / Aliasing',
      stem: 'Two different signals can produce exactly the same set of samples.',
      options: [
        { key: 'True', text: 'True' },
        { key: 'False', text: 'False' }
      ],
      ans: 'True',
      officialExp: '',
      arExp: 'صح 100%! وده جوهر مشكلة الـ Aliasing: إشارتين مختلفتين (مثلاً تردد عالي وتردد منخفض) ممكن يمروا بنفس نقط القياس (samples) بالضبط فيطلعوا نفس العينات (Lecture 3 — Slides 18, 40).'
    },
    {
      id: 'Q21', num: 21, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 30', type: 'MCQ',
      concept: 'Inner Product Synonyms',
      stem: 'Another name for the inner product is the:',
      options: [
        { key: 'A', text: 'Cross product' },
        { key: 'B', text: 'Matrix product' },
        { key: 'C', text: 'Fourier product' },
        { key: 'D', text: 'Dot product' }
      ],
      ans: 'D',
      officialExp: '',
      arExp: 'الـ Inner product ليه اسمين تانيين في المحاضرة: Scalar product أو Dot product (الضرب القياسي / النقطي) (Lecture 2 — Slide 30).'
    },
    {
      id: 'Q22', num: 22, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 35', type: 'MCQ',
      concept: 'Digital Cube Description',
      stem: 'The digital description of the cube consists of:',
      options: [
        { key: 'A', text: 'A list of vertices and a list of edges' },
        { key: 'B', text: 'A photograph' },
        { key: 'C', text: 'A list of colors only' },
        { key: 'D', text: 'A list of pixels only' }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'الوصف الرقمي (Modeling) للمكعب في نشاط المحاضرة الأولى بيتكون من قايمتين: قائمة رؤوس (8 vertices) وقائمة أضلاع/حواف (12 edges) (Lecture 1 — Slide 35).'
    },
    {
      id: 'Q23', num: 23, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 6', type: 'TF',
      concept: 'Comparing Coordinates Across Systems',
      stem: 'Coordinates from different systems can always be compared directly.',
      options: [
        { key: 'True', text: 'True' },
        { key: 'False', text: 'False' }
      ],
      ans: 'False',
      officialExp: '',
      arExp: 'غلط! المحاضرة بتحذر بوضوح في سلايد 6: مينفعش تقارن أرقام إحداثيات من أنظمة مختلفة مباشرة (زي Polar (r,θ) مقابل Cartesian (x,y)) لأن نفس الأرقام معناها مختلف تماماً (Lecture 2 — Slide 6).'
    },
    {
      id: 'Q24', num: 24, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slides 14, 26', type: 'MCQ',
      concept: 'Sample Placement Inside a Pixel',
      stem: 'Four coverage samples cluster at the pixel center and miss thin tips near its edges. What is a better placement?',
      options: [
        { key: 'A', text: 'Spread the four points across the pixel.' },
        { key: 'B', text: 'Use the same center point four times.' },
        { key: 'C', text: 'Cluster the points more tightly.' },
        { key: 'D', text: 'Place all four points along one edge.' }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'لو جمّعت الـ 4 عينات في نفس نقطة المركز كأنك عملت عينة واحدة وهتفوّت الأطراف الرفيعة. الحل الأفضل إنك توزّع الـ 4 نقط على مساحة البيكسل كلها (Spread the four points across the pixel) (Lecture 3 — Slides 14, 26).'
    },
    {
      id: 'Q25', num: 25, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slides 34, 38–39', type: 'MCQ',
      concept: 'Pinhole Projection Calculation',
      stem: 'For the lecture cube A=(1,1,1), E=(1,1,-1), and camera c=(0,0,-5), which are the projected points A and E?',
      options: [
        { key: 'A', text: '(1/4,1/4) and (1/6,1/6)' },
        { key: 'B', text: '(1,1) and (1,-1)' },
        { key: 'C', text: '(1/6,1/6) and (1/4,1/4)' },
        { key: 'D', text: '(1/5,1/5) and (1/5,-1/5)' }
      ],
      ans: 'C',
      officialExp: 'After subtracting the camera, depths are 6 for A and 4 for E.',
      arExp: 'خطوتين بالترتيب: أولاً نطرح الكاميرا c=(0,0,-5): نقطة A تبقى (1, 1, 1−(−5)) = (1, 1, 6) فنقسم على 6 تطلع (1/6, 1/6). نقطة E تبقى (1, 1, −1−(−5)) = (1, 1, 4) فنقسم على 4 تطلع (1/4, 1/4). خد بالك من الترتيب A ثم E عشان متتلخبطش مع اختيار A (Lecture 1 — Slides 34, 38–39).'
    },
    {
      id: 'Q26', num: 26, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 17', type: 'MCQ',
      concept: '3D Printer & Physical Matter',
      stem: 'A 3D printer is an example of turning digital information into:',
      options: [
        { key: 'A', text: 'Physical matter' },
        { key: 'B', text: 'Video' },
        { key: 'C', text: 'Sound' },
        { key: 'D', text: 'Smell' }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'الطابعة ثلاثية الأبعاد (3D Printer / MakerBot في سلايد 17) مثال على تحويل المعلومات الرقمية لمادة ملموسة (Physical matter) (Lecture 1 — Slide 17).'
    },
    {
      id: 'Q27', num: 27, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 52', type: 'MCQ',
      concept: 'Endpoint Ordering in Incremental Line Loop',
      stem: 'How could the simple special-case loop be used to draw a segment from pixel (7, 4) to pixel (1, 1)?',
      options: [
        { key: 'A', text: 'Swap the endpoints so u increases during traversal.' },
        { key: 'B', text: 'Keep the endpoints and negate the computed slope.' },
        { key: 'C', text: 'Swap the coordinate axes without reversing the traversal.' },
        { key: 'D', text: 'Keep the endpoints and replace rounding with truncation.' }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'اللوب البسيط بيفترض u₁ < u₂ و v₁ < v₂ و 0 < s < 1. هنا لو بدّلنا الطرفين بقوا من (1,1) إلى (7,4): كده u₁=1 < u₂=7 و v₁=1 < v₂=4 والميل s = 3/6 = 0.5 بين 0 و 1، فاللوب هيشتغل صح تماماً (Lecture 1 — Slide 52).'
    },
    {
      id: 'Q28', num: 28, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slide 12', type: 'MCQ',
      concept: '2D Counterclockwise Rotation by 90°',
      stem: 'Rotate (1, 1) counterclockwise by 90°. What is the result?',
      options: [
        { key: 'A', text: '(1, 1)' },
        { key: 'B', text: '(1, −1)' },
        { key: 'C', text: '(−1, −1)' },
        { key: 'D', text: '(−1, 1)' }
      ],
      ans: 'D',
      officialExp: 'A 90° counterclockwise rotation sends (x, y) to (−y, x).',
      arExp: 'الدوران 90° عكس عقارب الساعة بيستخدم cos90=0 و sin90=1 فالمصفوفة [[0, −1], [1, 0]] بتحوّل أي نقطة (x, y) إلى (−y, x). إذن (1, 1) تروح لـ (−1, 1) (Lecture 5 — Slide 12).'
    },
    {
      id: 'Q29', num: 29, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slides 12–14', type: 'MCQ',
      concept: 'Why Exact Pixel Area Coverage Is Hard',
      stem: 'Why is the "fraction of pixel area covered" approach hard when several triangles overlap in a pixel?',
      options: [
        { key: 'A', text: 'The overlapping triangles always split the pixel into equal areas.' },
        { key: 'B', text: "One triangle's visible part can split into separate, non-convex regions." },
        { key: 'C', text: "The front triangle's visible area is determined by the back triangle's color." },
        { key: 'D', text: 'The visible portion is always a single triangle clipped to the pixel.' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'حساب المساحة المغطاة بدقة هندسية بيبقى صعب جداً لما أكتر من مثلث يتداخلوا أو يخترقوا بعض جوه نفس البيكسل، لأن الجزء الظاهر من المثلث ممكن يتقسم لمناطق منفصلة وغير محدبة (separate, non-convex regions). عشان كده بنحلها بالـ Sampling (Lecture 3 — Slides 12–14).'
    },
    {
      id: 'Q30', num: 30, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 38', type: 'MCQ',
      concept: 'Derivation of Pinhole Projection Formula',
      stem: 'The projection formula is derived using:',
      options: [
        { key: 'A', text: 'Fourier transform' },
        { key: 'B', text: 'Numerical integration' },
        { key: 'C', text: 'Matrix inversion' },
        { key: 'D', text: 'Similar triangles' }
      ],
      ans: 'D',
      officialExp: '',
      arExp: 'قانون الإسقاط المنظوري u = x/z و v = y/z مستنتج ببساطة من تشابه المثلثات (Similar triangles): v/1 = y/z (Lecture 1 — Slide 38).'
    },
    {
      id: 'Q31', num: 31, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slides 38–39', type: 'MCQ',
      concept: 'Projecting Camera-Relative Endpoints',
      stem: 'A segment has 3D endpoints (2,2,4) and (6,2,4), both camera-relative. Its projected image endpoints are:',
      options: [
        { key: 'A', text: '(2,2),(6,2)' },
        { key: 'B', text: '(1/4,1/4),(3/4,1/4)' },
        { key: 'C', text: '(1/2,1/2),(3/2,1/2)' },
        { key: 'D', text: '(1/2,1/4),(3/2,1/4)' }
      ],
      ans: 'C',
      officialExp: 'Divide x and y of each endpoint by its depth z=4.',
      arExp: 'بما إن النقطتين أصلاً camera-relative (متطرح منهم الكاميرا جاهزين)، نقسم x و y على العمق z=4 مباشرة: (2/4, 2/4) = (1/2, 1/2) و (6/4, 2/4) = (3/2, 1/2) (Lecture 1 — Slides 38–39).'
    },
    {
      id: 'Q32', num: 32, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 20', type: 'MCQ',
      concept: 'Midpoint Formula',
      stem: 'The midpoint between vectors a and b is:',
      options: [
        { key: 'A', text: 'a+b' },
        { key: 'B', text: '(a+b)/2' },
        { key: 'C', text: 'a−b' },
        { key: 'D', text: 'ab' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'نقطة المنتصف بين متجهين a و b هي المتوسط الحسابي بتاعهم m = (a + b) / 2 (Lecture 2 — Slide 20).'
    },
    {
      id: 'Q33', num: 33, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 9', type: 'MCQ',
      concept: 'Distributive Vector Space Property',
      stem: 'Which property is illustrated in the lecture?',
      options: [
        { key: 'A', text: 'a(u+v)=au+av' },
        { key: 'B', text: 'a(u+v)=uv' },
        { key: 'C', text: 'a(u+v)=u+v' },
        { key: 'D', text: 'a(u+v)=av' }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'خاصية توزيع الضرب في ثابت على جمع المتجهات: a(u + v) = au + av، ودي مشروحة بصرياً بالمثلثات في سلايد 9 (Lecture 2 — Slide 9).'
    },
    {
      id: 'Q34', num: 34, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 5', type: 'MCQ',
      concept: 'What a Vector Encodes',
      stem: 'A vector fundamentally encodes:',
      options: [
        { key: 'A', text: 'Color and brightness' },
        { key: 'B', text: 'Direction and magnitude' },
        { key: 'C', text: 'Time and temperature' },
        { key: 'D', text: 'Area and volume' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'المتجه (Vector) هو "سهم صغير" بيحمل معلومتين أساسيتين: الاتجاه والمقدار (Direction and magnitude) (Lecture 2 — Slide 5).'
    },
    {
      id: 'Q35', num: 35, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 52', type: 'TF',
      concept: 'Modern Line Drawing vs Simple Incremental Loop',
      stem: 'The simple incremental loop is how lines are drawn in modern software and hardware.',
      options: [
        { key: 'True', text: 'True' },
        { key: 'False', text: 'False' }
      ],
      ans: 'False',
      officialExp: '',
      arExp: 'غلط! السلايد 52 بتقول بوضوح إن الكود البسيط ده للتوضيح بس ومش هو الطريقة اللي بترسم بيها البرامج وكروت الشاشة الحديثة (modern software and hardware) (Lecture 1 — Slide 52).'
    },
    {
      id: 'Q36', num: 36, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slides 24–25', type: 'MCQ',
      concept: 'Triangle Inequality',
      stem: 'Which norm property captures the idea that “the shortest path between two points is a straight line”?',
      options: [
        { key: 'A', text: '|cu| = |c||u|' },
        { key: 'B', text: '|u| + |v| ≥ |u + v|' },
        { key: 'C', text: '|u| ≥ 0' },
        { key: 'D', text: '|u| = 0 ⇔ u = 0' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'متباينة المثلث (Triangle Inequality): |u| + |v| ≥ |u + v| معناها إن المشي في خط مستقيم (u+v) دايماً أقصر أو يساوي المشي في ضلعين (u ثم v) (Lecture 2 — Slides 24–25).'
    },
    {
      id: 'Q37', num: 37, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 38', type: 'TF',
      concept: 'Inverse Depth Scaling in Perspective Projection',
      stem: 'Doubling z (with x and y fixed) halves the projected coordinates.',
      options: [
        { key: 'True', text: 'True' },
        { key: 'False', text: 'False' }
      ],
      ans: 'True',
      officialExp: '',
      arExp: 'صح! لأن u = x/z و v = y/z، فلو ضاعفت z (خليتها 2z) مع ثبات x و y، الناتج بيتقسم على 2 (يقل للنص) — وده السبب إن الأجسام الأبعد بتبان أصغر (Lecture 1 — Slide 38).'
    },
    {
      id: 'Q38', num: 38, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slide 15', type: 'MCQ',
      concept: 'Reflection Across the y-axis',
      stem: 'Which transformation has matrix rows (−1, 0) and (0, 1)?',
      options: [
        { key: 'A', text: 'A rotation by 180°' },
        { key: 'B', text: 'A reflection across the x-axis' },
        { key: 'C', text: 'A reflection across the y-axis' },
        { key: 'D', text: 'A reflection across the line y = x' }
      ],
      ans: 'C',
      officialExp: 'The x-coordinate changes sign and the y-coordinate stays fixed.',
      arExp: 'اضرب المصفوفة [[−1, 0], [0, 1]] في (x, y) يطلع (−x, y): يعني إشارة x اتقلبت (يمين بقى شمال) و y ثابتة، وده انعكاس حوالين محور y (reflection across the y-axis) (Lecture 5 — Slide 15).'
    },
    {
      id: 'Q39', num: 39, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slides 7, 10', type: 'MCQ',
      concept: 'Coverage Definition',
      stem: 'Coverage answers:',
      options: [
        { key: 'A', text: 'Which pixel is brightest?' },
        { key: 'B', text: 'Which pixels overlap the triangle?' },
        { key: 'C', text: 'Which shader is used?' },
        { key: 'D', text: 'Which texture is loaded?' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'الـ Coverage (التغطية) بيجاوب على سؤال: أنهي بيكسلات بيغطيها أو يتقاطع معاها المثلث؟ (Which pixels overlap the triangle?) (Lecture 3 — Slides 7, 10).'
    },
    {
      id: 'Q40', num: 40, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slide 20', type: 'MCQ',
      concept: 'Piecewise Linear Reconstruction',
      stem: 'Piecewise linear reconstruction computes the value at a point by:',
      options: [
        { key: 'A', text: 'Linearly interpolating between the two closest samples' },
        { key: 'B', text: 'Copying the closest sample only' },
        { key: 'C', text: 'Averaging all samples in the signal' },
        { key: 'D', text: 'Setting the value to zero' }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'الـ Piecewise linear reconstruction بتحسب القيمة عند أي نقطة عن طريق الاستيفاء الخطي (توصيل خط مستقيم) بين أقرب عينتين (Linearly interpolating between the two closest samples). أما نسخ أقرب عينة بس فده Nearest Neighbor / Piecewise Constant (Lecture 3 — Slide 20).'
    },
    {
      id: 'Q41', num: 41, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slides 19–20, 22–23', type: 'MCQ',
      concept: 'Smoothness of Reconstruction Methods',
      stem: 'Which reconstruction usually appears smoother?',
      options: [
        { key: 'A', text: 'Nearest Neighbor' },
        { key: 'B', text: 'Piecewise Constant' },
        { key: 'C', text: 'Linear Interpolation' },
        { key: 'D', text: 'No difference' }
      ],
      ans: 'C',
      officialExp: '',
      arExp: 'الـ Linear Interpolation بيوصل بين العينات بشكل تدريجي ناعم، بينما Nearest Neighbor / Piecewise Constant بيعمل درجات حادة/مربعات (blocky/staircase) (Lecture 3 — Slides 19–20, 22–23).'
    },
    {
      id: 'Q42', num: 42, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slide 6', type: 'MCQ',
      concept: 'Rasterization Pipeline Order',
      stem: 'Which sequence matches the main rasterization-pipeline sketch from the lecture?',
      options: [
        { key: 'A', text: 'Position → project → interpolate attributes → sample coverage → shade → combine' },
        { key: 'B', text: 'Position → sample coverage → project → interpolate attributes → shade → combine' },
        { key: 'C', text: 'Position → project → sample coverage → interpolate attributes → shade → combine' },
        { key: 'D', text: 'Position → project → sample coverage → shade → interpolate attributes → combine' }
      ],
      ans: 'C',
      officialExp: 'The lecture slide orders the processing stages from object positioning to final image composition.',
      arExp: 'الترتيب الـ 6 الإجباري في سلايد 6: (1) Position/Transform → (2) Project للشاشة → (3) Sample coverage (نعرف أنهي بيكسلات جوه المثلث الأول!) → (4) Interpolate attributes عند العينات المغطاة → (5) Shade/Textures → (6) Combine (depth & alpha) (Lecture 3 — Slide 6).'
    },
    {
      id: 'Q43', num: 43, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slides 16, 24', type: 'MCQ',
      concept: 'Definition of Sampling',
      stem: 'Sampling is best defined as:',
      options: [
        { key: 'A', text: 'Compressing a signal' },
        { key: 'B', text: 'Measuring a signal at discrete locations' },
        { key: 'C', text: 'Reconstructing a signal' },
        { key: 'D', text: 'Interpolating a signal' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'الـ Sampling (أخذ العينات) هو قياس قيمة إشارة متصلة عند مواضع منفصلة (Measuring a signal at discrete locations). عكسها Reconstruction اللي هي إعادة بناء الإشارة من العينات (Lecture 3 — Slides 16, 24).'
    },
    {
      id: 'Q44', num: 44, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 38', type: 'MCQ',
      concept: 'Points on the Same Projection Ray',
      stem: 'Which two points (given relative to the camera) project to the same image point?',
      options: [
        { key: 'A', text: '(1, 2, 4) and (2, 2, 4)' },
        { key: 'B', text: '(1, 2, 4) and (2, 4, 8)' },
        { key: 'C', text: '(1, 2, 4) and (2, 4, 4)' },
        { key: 'D', text: '(1, 2, 4) and (1, 2, 8)' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'النقطتين اللي يقعوا على نفس الشعاع من الكاميرا (مضاعفات ثابتة لنفس المتجه) بيتسقطوا على نفس النقطة! جرب القسمة على z: (1/4, 2/4) = (1/4, 1/2)، و (2/8, 4/8) = (1/4, 1/2) — متطابقين تماماً! (Lecture 1 — Slide 38).'
    },
    {
      id: 'Q45', num: 45, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 32', type: 'MCQ',
      concept: 'Foundations of Computer Graphics',
      stem: 'Which foundation topic answers "how do you acquire and reproduce a signal?"',
      options: [
        { key: 'A', text: 'Numerical methods' },
        { key: 'B', text: 'Perception' },
        { key: 'C', text: 'Sampling and aliasing' },
        { key: 'D', text: 'Radiometry and light transport' }
      ],
      ans: 'C',
      officialExp: '',
      arExp: 'في سلايد 32 (Foundations): موضوع "Sampling and aliasing" هو بالضبط اللي بيجاوب على سؤال "how do you acquire and reproduce a signal?" (Lecture 1 — Slide 32).'
    },
    {
      id: 'Q46', num: 46, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 32', type: 'MCQ',
      concept: 'Inner Product of a Vector with Itself',
      stem: 'For any vector u, ⟨u, u⟩ equals:',
      options: [
        { key: 'A', text: '|u|²' },
        { key: 'B', text: '|u|' },
        { key: 'C', text: '0' },
        { key: 'D', text: '2|u|' }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'الضرب الداخلي لمتجه في نفسه ⟨u, u⟩ = u₁² + … + uₙ² = |u|² (مربع الطول، مش الطول نفسه!) (Lecture 2 — Slide 32).'
    },
    {
      id: 'Q47', num: 47, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slide 10', type: 'MCQ',
      concept: 'Three Defining Properties of a Rotation',
      stem: 'Which three basic properties define a rotation?',
      options: [
        { key: 'A', text: 'Fixed origin, doubled distances, same orientation' },
        { key: 'B', text: 'Fixed origin, same distances, same orientation' },
        { key: 'C', text: 'Shifted origin, same distances, same orientation' },
        { key: 'D', text: 'Fixed origin, same distances, reversed orientation' }
      ],
      ans: 'B',
      officialExp: 'A reflection reverses orientation. A nonzero translation moves the origin.',
      arExp: 'الدوران (Rotation) بيتعرف بـ 3 شروط أساسية مع بعض: (1) يثبت نقطة الأصل (Fixed origin)، (2) يحافظ على المسافات (same distances)، (3) يحافظ على الاتجاه/التوجيه (same orientation، yani det > 0). لو عكس التوجيه يبقى Reflection، ولو حرك الأصل يبقى Translation (Lecture 5 — Slide 10).'
    },
    {
      id: 'Q48', num: 48, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slide 2', type: 'MCQ',
      concept: 'Rasterization vs Ray Tracing Use Case',
      stem: 'Which technique is generally preferred for a fast, interactive preview of vector artwork?',
      options: [
        { key: 'A', text: 'Ray tracing for realistic lighting' },
        { key: 'B', text: 'Rasterization for fast primitive coverage' },
        { key: 'C', text: 'Either technique at the same expected speed' },
        { key: 'D', text: 'Choosing solely by output resolution' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'في سلايد 2: الـ Rasterization سريعة جداً (مليارات المثلثات في الثانية) وممتازة للمعاينة التفاعلية السريعة والرسومات المتجهة والخطوط، بينما Ray Tracing أبطأ وأقوى في الإضاءة الواقعية (Lecture 3 — Slide 2).'
    },
    {
      id: 'Q49', num: 49, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slides 38–39', type: 'MCQ',
      concept: 'Vertical Projected Segment',
      stem: 'Why does a 3D segment whose endpoints share the same x and z (relative to the camera) project to a vertical segment?',
      options: [
        { key: 'A', text: 'Both endpoints have the same projected vertical coordinate v.' },
        { key: 'B', text: 'Both endpoints have equal horizontal and vertical coordinates.' },
        { key: 'C', text: 'Both endpoints have the same projected horizontal coordinate u.' },
        { key: 'D', text: 'The projection places both endpoints at the image center.' }
      ],
      ans: 'C',
      officialExp: '',
      arExp: 'بما إن u = x/z والطرفين ليهم نفس x ونفس z، يبقى الاتنين ليهم نفس الإحداثي الأفقي المسقط u! وأي خط طرفيه ليهم نفس u وبيختلفوا في v بيبقى خط رأسي (vertical) (Lecture 1 — Slides 38–39).'
    },
    {
      id: 'Q50', num: 50, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 14', type: 'MCQ',
      concept: 'Zero Vector in Function Space',
      stem: 'In a space of functions, the “zero vector” is:',
      options: [
        { key: 'A', text: 'The function equal to zero for all x' },
        { key: 'B', text: 'The derivative of f' },
        { key: 'C', text: 'The function f(x) = x' },
        { key: 'D', text: 'The function f(x) = 1' }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'في فضاء الدوال (Function space)، الـ "zero vector" هو الدالة اللي قيمتها بتساوي صفر عند كل قيم x (يعني 0(x) = 0 ∀x) بحيث لو جمعتها على أي دالة f ترجعلك f زي ما هي (Lecture 2 — Slide 14).'
    },
    {
      id: 'Q51', num: 51, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slides 6, 13', type: 'MCQ',
      concept: '3D Rotation Diagram in x₁x₃-Plane',
      stem: 'Which 3D rotation R maps u to Ru in the x₁x₃-plane?',
      diagram: 'assets/img/q51-rotation.svg',
      options: [
        { key: 'A', text: 'A rotation of +90° about x₂' },
        { key: 'B', text: 'A rotation of −90° about x₂' },
        { key: 'C', text: 'A rotation of +90° about x₁' },
        { key: 'D', text: 'A rotation of +90° about x₃' }
      ],
      ans: 'A',
      officialExp: 'A +90° rotation about x₂ sends (0, 0, 1) to (1, 0, 0), as shown.',
      arExp: 'الرسمة بتورينا إننا باصّين من ناحية +x₂ (المحور الثابت)، والمتجه u اللي على محور +x₃ (يعني (0,0,1)) لف 90° عكس عقارب الساعة ووصل لمحور +x₁ (يعني (1,0,0)). جرب تعوّض بـ θ = +90° في مصفوفة R_x2 = [[c,0,s],[0,1,0],[−s,0,c]]: تبقى [[0,0,1],[0,1,0],[−1,0,0]] × (0,0,1)ᵀ = (1,0,0)ᵀ بالضبط! (Lecture 5 — Slides 6, 13).'
    },
    {
      id: 'Q52', num: 52, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slides 16–17', type: 'MCQ',
      concept: 'Sampling Rate vs Sampling Interval',
      stem: 'Two clips store the same number of uniformly spaced audio samples. Clip A spans 0.5 seconds and clip B spans 1 second, using the same convention for the start and end of each sampling interval. If clip B was sampled at 44.1 kHz, what is true of clip A?',
      options: [
        { key: 'A', text: 'Its rate is 22.05 kHz and its interval is twice as long.' },
        { key: 'B', text: 'Its rate is 44.1 kHz and its interval is unchanged.' },
        { key: 'C', text: 'Its rate is 88.2 kHz and its interval is twice as long.' },
        { key: 'D', text: 'Its rate is 88.2 kHz and its interval is half as long.' }
      ],
      ans: 'D',
      officialExp: '',
      arExp: 'نفس عدد العينات محشور في نص المدة (0.5 ثانية بدل 1 ثانية)! ده معناه إننا بنقيس أسرع مرتين: معدل أخذ العينات (rate) يتضاعف من 44.1 kHz لـ 88.2 kHz، والمسافة الزمنية بين كل عينة والتانية (interval) تقل للنص (Lecture 3 — Slides 16–17).'
    },
    {
      id: 'Q53', num: 53, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slide 2', type: 'MCQ',
      concept: 'Rasterization vs Ray Tracing Core Loop',
      stem: 'Which statement best describes rasterization?',
      options: [
        { key: 'A', text: 'Determining which primitives are visible for each pixel' },
        { key: 'B', text: 'Determining which pixels are covered by each primitive' },
        { key: 'C', text: 'Compressing image data' },
        { key: 'D', text: 'Calculating lighting only' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'احفظ الفرق الذهبي من سلايد 2: Rasterization = لكل Primitive (مثلث)، أنهي Pixels بتتغطى بيه؟ أما اختيار A ("لكل Pixel، أنهي Primitives ظاهرة؟") فده تعريف الـ Ray Tracing! (Lecture 3 — Slide 2).'
    },
    {
      id: 'Q54', num: 54, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 12', type: 'MCQ',
      concept: 'Why Visual Information?',
      stem: 'Which reason motivates focusing on visual information?',
      options: [
        { key: 'A', text: 'It requires less data to encode than sound or touch.' },
        { key: 'B', text: 'Vision uses much of the brain, and the eyes carry high-bandwidth input.' },
        { key: 'C', text: 'The eyes mainly detect changes rather than receive detailed visual information.' },
        { key: 'D', text: 'The display determines how much processing the brain allocates to vision.' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'في سلايد 12: حوالي 30% من المخ مخصص لمعالجة الرؤية، والعينين هما أعلى "منفذ" لنقل البيانات (highest-bandwidth port) للمخ البشري (Lecture 1 — Slide 12).'
    },
    {
      id: 'Q55', num: 55, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slides 37, 40', type: 'MCQ',
      concept: 'Low-Frequency Signals',
      stem: 'Low-frequency signals vary:',
      options: [
        { key: 'A', text: 'Rapidly' },
        { key: 'B', text: 'Slowly' },
        { key: 'C', text: 'Randomly' },
        { key: 'D', text: 'Infinitely' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'التردد المنخفض (Low frequency) معناه إن الإشارة بتتغير ببطء (vary slowly)، بينما التردد العالي (High frequency) بيتغير بسرعة (vary rapidly) (Lecture 3 — Slides 37, 40).'
    },
    {
      id: 'Q56', num: 56, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 35', type: 'MCQ',
      concept: 'Computing L² Inner Product',
      stem: 'For f(x)=x and g(x)=1 on [0,1], their L2 inner product is:',
      options: [
        { key: 'A', text: '1/2' },
        { key: 'B', text: '0' },
        { key: 'C', text: '1' },
        { key: 'D', text: '1/3' }
      ],
      ans: 'A',
      officialExp: 'Integral from 0 to 1 of x*1 dx=1/2.',
      arExp: 'قانون الـ L² inner product على [0,1] هو ∫₀¹ f(x)·g(x) dx = ∫₀¹ (x · 1) dx = [x² / 2] من 0 لـ 1 = 1/2 (Lecture 2 — Slide 35).'
    },
    {
      id: 'Q57', num: 57, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slide 26', type: 'MCQ',
      concept: 'Pixel Center Sampling Convention',
      stem: 'The pixel labeled (7,3) is sampled at its center using the lecture convention (x+0.5,y+0.5). What point is tested?',
      options: [
        { key: 'A', text: '(7.5,3.5)' },
        { key: 'B', text: '(7.5,3)' },
        { key: 'C', text: '(7,3)' },
        { key: 'D', text: '(8,4)' }
      ],
      ans: 'A',
      officialExp: 'Add 0.5 to both integer pixel indices.',
      arExp: 'بحسب قاعدة المحاضرة في سلايد 26، البيكسل (x, y) مركزه عند (x+0.5, y+0.5). بنزود 0.5 على الاتنين: (7+0.5, 3+0.5) = (7.5, 3.5) (Lecture 3 — Slide 26).'
    },
    {
      id: 'Q58', num: 58, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slides 5, 8–9', type: 'TF',
      concept: 'Nonzero Translation Is NOT Linear',
      stem: 'A translation by a nonzero vector is a linear transformation.',
      options: [
        { key: 'True', text: 'True' },
        { key: 'False', text: 'False' }
      ],
      ans: 'False',
      officialExp: 'A nonzero translation moves the origin. A linear map fixes it.',
      arExp: 'غلط! الإزاحة بمتجه غير صفري f(x) = x + t بتحرك نقطة الأصل (f(0) = t ≠ 0)، بينما أي تحويل خطي لازم يثبت نقطة الأصل f(0) = 0 (Lecture 5 — Slides 5, 8–9).'
    },
    {
      id: 'Q59', num: 59, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slide 9', type: 'MCQ',
      concept: 'Distance Preservation Definition',
      stem: 'Which equality directly defines distance preservation for arbitrary points x and y?',
      options: [
        { key: 'A', text: '‖f(x) − f(y)‖ = ‖x + y‖' },
        { key: 'B', text: '‖f(x) − f(y)‖ = ‖x − y‖' },
        { key: 'C', text: '‖f(x) + f(y)‖ = ‖x + y‖' },
        { key: 'D', text: 'f(x) + f(y) = x + y' }
      ],
      ans: 'B',
      officialExp: 'Distance preservation is defined by ‖f(x) − f(y)‖ = ‖x − y‖ for all x and y. Stronger conditions may imply this equality without being the definition of distance preservation.',
      arExp: 'المسافة بين أي نقطتين x و y هي ‖x − y‖. فالحفاظ على المسافة (Distance preservation / Isometry) معناه إن المسافة بعد التحويل بتساوي المسافة قبله: ‖f(x) − f(y)‖ = ‖x − y‖ (Lecture 5 — Slide 9).'
    },
    {
      id: 'Q60', num: 60, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slide 28', type: 'MCQ',
      concept: 'Top-Left Rule — Left Edge Definition',
      stem: 'A "left edge" of a triangle is:',
      options: [
        { key: 'A', text: "A nonhorizontal edge on the triangle's left side" },
        { key: 'B', text: "A horizontal edge along the triangle's upper boundary" },
        { key: 'C', text: "A nonhorizontal edge on the triangle's right side" },
        { key: 'D', text: "A horizontal edge along the triangle's lower boundary" }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'في قاعدة الـ Top-Left Rule: الـ Top edge هو الضلع الأفقي اللي فوق كل الأضلاع، أما الـ Left edge فهو أي ضلع غير أفقي (nonhorizontal) واقع على الجانب الأيسر من المثلث (Lecture 3 — Slide 28).'
    },
    {
      id: 'Q61', num: 61, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slides 15, 19', type: 'MCQ',
      concept: 'Linear Combination of Vectors',
      stem: 'What is 2(1,-2)+3(0,4)?',
      options: [
        { key: 'A', text: '(5,8)' },
        { key: 'B', text: '(2,4)' },
        { key: 'C', text: '(2,8)' },
        { key: 'D', text: '(2,-8)' }
      ],
      ans: 'C',
      officialExp: '2(1,-2)=(2,-4); 3(0,4)=(0,12); sum=(2,8). 4)',
      arExp: 'نضرب كل متجه في الثابت بتاعه ثم نجمع كل إحداثي مع نظيره: 2(1, −2) = (2, −4) و 3(0, 4) = (0, 12)، المجموع = (2+0, −4+12) = (2, 8). (ملحوظة مصدرية: الشرح الرسمي المطبوع ينتهي برقم مطبعي زائد "4)" وتم نقله كما هو بأمانة) (Lecture 2 — Slides 15, 19).'
    },
    {
      id: 'Q62', num: 62, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 41', type: 'MCQ',
      concept: 'Evaluating a Linear Map',
      stem: 'Let f(x,y)=(2x+y, x-y). Find f(2,3).',
      options: [
        { key: 'A', text: '(7,-1)' },
        { key: 'B', text: '(4,-3)' },
        { key: 'C', text: '(5,1)' },
        { key: 'D', text: '(7,1)' }
      ],
      ans: 'A',
      officialExp: 'Compute 2*2+3=7 and 2-3=-1.',
      arExp: 'تعويض مباشر بـ x=2 و y=3: الإحداثي الأول = 2(2) + 3 = 7، والإحداثي التاني = 2 − 3 = −1، الناتج (7, −1) (Lecture 2 — Slide 41).'
    },
    {
      id: 'Q63', num: 63, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 51', type: 'MCQ',
      concept: 'Line Rasterizer Work Efficiency',
      stem: 'A good line rasterizer should do work proportional to:',
      options: [
        { key: 'A', text: 'The total number of pixels in the image' },
        { key: 'B', text: 'The number of pixels in the drawing of the line' },
        { key: 'C', text: 'The number of colors' },
        { key: 'D', text: 'The screen size squared' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'الشاشة فيها n² بيكسل لكن الخط نفسه طوله حوالي n بيكسل بس! فخوارزمية رسم الخط الكويسة لازم تعمل شغل متناسب مع عدد البيكسلات المرسومة في الخط نفسه O(n) مش كل بيكسلات الشاشة O(n²) (Lecture 1 — Slide 51).'
    },
    {
      id: 'Q64', num: 64, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slides 39–40', type: 'TF',
      concept: 'Audio Aliasing (Chirp Demo)',
      stem: 'In audio, aliasing can make a rising tone seem to fall back down.',
      options: [
        { key: 'True', text: 'True' },
        { key: 'False', text: 'False' }
      ],
      ans: 'True',
      officialExp: '',
      arExp: 'صح! في تجربة الصوت في المحاضرة (Slides 39–40)، لما تردد النغمة يزيد عن قدرة معدل أخذ العينات، بيحصل Aliasing فبدل ما الصوت يفضل يعلى بيبدأ ينزل لتحت تاني (Lecture 3 — Slides 39–40).'
    },
    {
      id: 'Q65', num: 65, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slides 33–35', type: 'MCQ',
      concept: 'Modeling vs Rendering',
      stem: 'Which statement correctly distinguishes modeling from rendering?',
      options: [
        { key: 'A', text: 'Modeling creates the image; rendering describes the scene.' },
        { key: 'B', text: 'Modeling describes the scene; rendering produces its image.' },
        { key: 'C', text: 'Modeling selects screen pixels; rendering defines the scene geometry.' },
        { key: 'D', text: "Modeling sets image colors; rendering stores the objects' coordinates." }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'الفرق الأساسي: الـ Modeling هو "وصف المشهد" رقمياً (أبعاد، رؤوس، أضلاع)، والـ Rendering هو "إنتاج الصورة" من الوصف ده (Lecture 1 — Slides 33–35).'
    },
    {
      id: 'Q66', num: 66, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 5', type: 'MCQ',
      concept: 'Polar Coordinates',
      stem: 'Encoding a 2D vector by a length and an angle uses:',
      options: [
        { key: 'A', text: 'Homogeneous coordinates' },
        { key: 'B', text: 'Binary coordinates' },
        { key: 'C', text: 'Cartesian coordinates' },
        { key: 'D', text: 'Polar coordinates' }
      ],
      ans: 'D',
      officialExp: '',
      arExp: 'توصيف متجه 2D بالطول والزاوية (r, θ) اسمه الإحداثيات القطبية (Polar coordinates)، أما توصيفه بـ (x, y) فاسمه Cartesian coordinates (Lecture 2 — Slide 5).'
    },
    {
      id: 'Q67', num: 67, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 38', type: 'TF',
      concept: 'Division by Zero at z = 0',
      stem: 'The formula u = x/z is defined for a point with z = 0 relative to the camera.',
      options: [
        { key: 'True', text: 'True' },
        { key: 'False', text: 'False' }
      ],
      ans: 'False',
      officialExp: '',
      arExp: 'غلط! القسمة على صفر (z = 0) غير معرّفة رياضياً (undefined)، فالنقطة اللي عمقها z = 0 بالنسبة للكاميرا مينفعش تتعوض في u = x/z (Lecture 1 — Slide 38).'
    },
    {
      id: 'Q68', num: 68, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slide 45', type: 'MCQ',
      concept: 'High-Pass Filter',
      stem: 'A high-pass filter preserves:',
      options: [
        { key: 'A', text: 'Smooth gradients' },
        { key: 'B', text: 'Edges' },
        { key: 'C', text: 'Uniform colors' },
        { key: 'D', text: 'Blur only' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'فلتر التردد العالي (High-pass filter) بيعدي التغيرات السريعة بس، وفي الصور التغيرات السريعة هي الحواف (Edges)! بينما الفلتر منخفض التردد (Low-pass) بيحتفظ بالمناطق الناعمة والـ blur (Lecture 3 — Slide 45).'
    },
    {
      id: 'Q69', num: 69, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slide 2', type: 'MCQ',
      concept: 'Definition of a Spatial Transformation',
      stem: 'Each spatial transformation is a function that:',
      options: [
        { key: 'A', text: 'moves all points by one fixed offset' },
        { key: 'B', text: 'assigns each point a location in space' },
        { key: 'C', text: 'rotates all points about one axis' },
        { key: 'D', text: 'preserves all distances between points' }
      ],
      ans: 'B',
      officialExp: 'A point may move or stay fixed. Distance preservation is optional.',
      arExp: 'التعريف العام للتحويل المكاني (Spatial transformation) في سلايد 2 هو دالة f: ℝⁿ → ℝⁿ بتعيّن لكل نقطة موقعاً جديداً (أو نفس موقعها) في الفضاء (assigns each point a location in space). الإزاحة والدوران والحفاظ على المسافة دي حالات خاصة مش التعريف العام (Lecture 5 — Slide 2).'
    },
    {
      id: 'Q70', num: 70, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 52', type: 'MCQ',
      concept: 'Assumptions of the Special-Case Incremental Loop',
      stem: 'An implementation swaps a line\'s endpoints to ensure u1<u2. What additional condition MUST be checked before using the lecture special-case loop unchanged?',
      options: [
        { key: 'A', text: 'Whether the line is antialiased' },
        { key: 'B', text: 'Whether the color is RGB' },
        { key: 'C', text: 'Whether 0<s<1 and v1<v2' },
        { key: 'D', text: 'Whether the image width is even' }
      ],
      ans: 'C',
      officialExp: 'Reordering endpoints does not make a steep or negative-slope line satisfy the other assumptions.',
      arExp: 'تبديل الطرفين بيضمن بس إن u₁ < u₂، لكن الكود الخاص في سلايد 52 محتاج كمان شرطين عشان يشتغل من غير تعديل: إن v₁ < v₂ (ميل موجب) وإن 0 < s < 1 (ميل أقل من 1 عشان ميبقاش فيه فجوات بين البيكسلات) (Lecture 1 — Slide 52).'
    },
    {
      id: 'Q71', num: 71, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slide 36', type: 'MCQ',
      concept: 'Norm of an Image Derivative',
      stem: 'Measuring the norm of an image\'s derivative is useful because it captures:',
      options: [
        { key: 'A', text: 'The file size of the image' },
        { key: 'B', text: 'The color depth of the image' },
        { key: 'C', text: 'Only the total brightness of the image' },
        { key: 'D', text: 'Edges (“interesting stuff”) in the image' }
      ],
      ans: 'D',
      officialExp: '',
      arExp: 'المشتقة بتقيس معدل التغير السريع في الإضاءة، فحساب الـ norm لمشتقة الصورة بيطلعلك الحواف (Edges) اللي المحاضرة بتسميها "interesting stuff" (Lecture 2 — Slide 36).'
    },
    {
      id: 'Q72', num: 72, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 52', type: 'MCQ',
      concept: 'Slope Calculation',
      stem: 'What is the slope s of the line from (0,0) to (5,2)?',
      options: [
        { key: 'A', text: '2' },
        { key: 'B', text: '5/2' },
        { key: 'C', text: '1/5' },
        { key: 'D', text: '2/5' }
      ],
      ans: 'D',
      officialExp: '',
      arExp: 'الميل s = (v₂ − v₁) / (u₂ − u₁) = (2 − 0) / (5 − 0) = 2/5. اوعى تقلبها وتخليها Δu/Δv! (Lecture 1 — Slide 52).'
    },
    {
      id: 'Q73', num: 73, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slides 24–26', type: 'MCQ',
      concept: 'Applying the Triangle Inequality',
      stem: 'If |u| = 3 and |v| = 4, which value of |u + v| is impossible?',
      options: [
        { key: 'A', text: '7' },
        { key: 'B', text: '1' },
        { key: 'C', text: '5' },
        { key: 'D', text: '8' }
      ],
      ans: 'D',
      officialExp: '',
      arExp: 'بمتباينة المثلث: أقصى قيمة لـ |u + v| هي |u| + |v| = 3 + 4 = 7 (لو في نفس الاتجاه)، وأقل قيمة هي |4 − 3| = 1 (لو عكس الاتجاه). بالتالي 8 مستحيلة لأنها أكبر من 7 (Lecture 2 — Slides 24–26).'
    },
    {
      id: 'Q74', num: 74, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slides 48–49', type: 'TF',
      concept: 'Diamond Rule vs Intersected Pixels',
      stem: 'The diamond rule always lights exactly the same pixels as "light up all pixels intersected by the line".',
      options: [
        { key: 'True', text: 'True' },
        { key: 'False', text: 'False' }
      ],
      ans: 'False',
      officialExp: '',
      arExp: 'غلط! قاعدة الماسة (Diamond rule) بتنور البيكسل بس لو الخط قطع "الماسة الداخلية" بتاعته، أما قاعدة "أي بيكسل متقاطع" بتنور بيكسلات أكتر حتى لو الخط لمس الزاوية بس — عشان كده النتيجتين مختلفتين (Lecture 1 — Slides 48–49).'
    },
    {
      id: 'Q75', num: 75, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slide 5', type: 'MCQ',
      concept: 'Why Triangles Are Preferred in Graphics',
      stem: 'Why are triangles preferred in graphics?',
      options: [
        { key: 'A', text: 'Always planar' },
        { key: 'B', text: 'Easy interpolation' },
        { key: 'C', text: 'Can approximate arbitrary surfaces' },
        { key: 'D', text: 'All of the above' }
      ],
      ans: 'D',
      officialExp: '',
      arExp: 'المثلثات هي الملكة في الجرافيكس لكل الأسباب التلاتة معاً: دايماً مسطحة (planar)، سهلة الاستيفاء (barycentric interpolation)، وتقدر تقرّب أي سطح معقد (All of the above) (Lecture 3 — Slide 5).'
    },
    {
      id: 'Q76', num: 76, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slides 34–35', type: 'MCQ',
      concept: 'Number of Cube Vertices',
      stem: 'How many vertices does a cube have?',
      options: [
        { key: 'A', text: '12' },
        { key: 'B', text: '6' },
        { key: 'C', text: '4' },
        { key: 'D', text: '8' }
      ],
      ans: 'D',
      officialExp: '',
      arExp: 'المكعب ليه 8 رؤوس (A إلى H)، و 12 ضلع/حافة (edges)، و 6 أوجه (faces). هنا السؤال عن الـ vertices فتبقى 8 (Lecture 1 — Slides 34–35).'
    },
    {
      id: 'Q77', num: 77, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 52', type: 'TF',
      concept: 'Order of Increment Before Draw in Lecture Pseudocode',
      stem: 'For the lecture incremental pseudocode, a point at the first endpoint is not guaranteed to be the first pixel lit, because v is incremented before drawing.',
      options: [
        { key: 'True', text: 'True' },
        { key: 'False', text: 'False' }
      ],
      ans: 'True',
      officialExp: 'If the slope is high enough, the first rounded v differs from v1.',
      arExp: 'صح! بص على كود سلايد 52: اللوب بتعمل v += s الأول وبعدين draw(u, round(v))! فلو الميل s ≥ 0.5 (مثلاً 0.6)، أول قيمة لـ v هتكون v₁ + 0.6 وتتقرّب لـ v₁ + 1 مش v₁ (Lecture 1 — Slide 52).'
    },
    {
      id: 'Q78', num: 78, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slides 45, 47', type: 'MCQ',
      concept: 'Span of Two Non-Parallel Vectors in ℝ²',
      stem: 'Which statement describes the span of two non-parallel vectors in the plane?',
      options: [
        { key: 'A', text: 'A single point' },
        { key: 'B', text: 'A single line' },
        { key: 'C', text: 'The entire plane' },
        { key: 'D', text: 'A circle' }
      ],
      ans: 'C',
      officialExp: '',
      arExp: 'أي متجهين غير متوازيين (linearly independent) في المستوى 2D بيقدروا يولّدوا بتركيباتهم الخطية كل نقط المستوى بالكامل (The entire plane) (Lecture 2 — Slides 45, 47).'
    },
    {
      id: 'Q79', num: 79, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slides 27–28', type: 'MCQ',
      concept: 'Why Edge Tie-Breaking Is Necessary',
      stem: 'Two triangles share an edge that passes exactly through a sample point and no tie-breaking rule is used. What can go wrong?',
      options: [
        { key: 'A', text: 'The triangles will merge into one' },
        { key: 'B', text: 'The GPU will switch to ray tracing' },
        { key: 'C', text: 'The sample may be drawn twice or not drawn at all' },
        { key: 'D', text: 'The sample becomes transparent' }
      ],
      ans: 'C',
      officialExp: '',
      arExp: 'لو نقطة العينة وقعت بالضبط على ضلع مشترك بين مثلثين ومفيش قاعدة فصل (tie-breaking rule like Top-Left)، يا إما المثلثين يحسبوها فتترسم مرتين (غلط مع الشفافية) يا إما الاتنين يستبعدوها فتعمل ثقب/شرخ ومترسمش خالص! (Lecture 3 — Slides 27–28).'
    },
    {
      id: 'Q80', num: 80, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slide 28', type: 'MCQ',
      concept: 'Top-Left Rule Application',
      stem: 'Triangle A=(0,4),B=(4,4),C=(0,0) has a horizontal TOP edge AB. Under the lecture top-left rule, a sample at (2,4) is:',
      options: [
        { key: 'A', text: 'Excluded because all boundaries are rejected' },
        { key: 'B', text: 'Included by that top edge' },
        { key: 'C', text: 'Always counted twice' },
        { key: 'D', text: 'Outside the triangle entirely' }
      ],
      ans: 'B',
      officialExp: 'A sample on a top edge is included, provided other edge tests permit it.',
      arExp: 'النقطة (2,4) واقعة بالضبط في منتصف الضلع الأفقي العلوي AB (Top edge). وتحت قاعدة الـ Top-Left Rule، أي نقطة على Top edge أو Left edge بتُعتبر داخل المثلث (Included) (Lecture 3 — Slide 28).'
    },
    {
      id: 'Q81', num: 81, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 47', type: 'MCQ',
      concept: 'Definition of Rasterization (Lecture 1)',
      stem: 'Rasterization is the process of:',
      options: [
        { key: 'A', text: 'Assigning colors to an already discrete pixel grid' },
        { key: 'B', text: 'Reconstructing a continuous shape from its raster image' },
        { key: 'C', text: 'Projecting a 3D shape onto a continuous image plane' },
        { key: 'D', text: 'Mapping continuous geometry onto a discrete pixel grid' }
      ],
      ans: 'D',
      officialExp: '',
      arExp: 'الـ Rasterization في سلايد 47: تحويل الهندسة المتصلة (continuous geometry) إلى تمثيل منفصل على شبكة البيكسلات (discrete pixel grid) (Lecture 1 — Slide 47).'
    },
    {
      id: 'Q82', num: 82, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 52', type: 'MCQ',
      concept: 'Tracing the Incremental Line Loop',
      stem: 'A line has endpoints (1,2) and (7,5). Starting v=2 and updating by s each time, what is v immediately before the THIRD draw call?',
      options: [
        { key: 'A', text: '4.0' },
        { key: 'B', text: '2.5' },
        { key: 'C', text: '3.5' },
        { key: 'D', text: '3.0' }
      ],
      ans: 'C',
      officialExp: 's=3/6=0.5; before draws 1,2,3, v=2.5,3.0,3.5.',
      arExp: 'احسب الميل s = (5−2)/(7−1) = 3/6 = 0.5. وبما إن اللوب بتزود v += s قبل كل draw: قبل الـ draw الأولى v = 2 + 0.5 = 2.5، قبل التانية v = 3.0، قبل التالتة v = 3.5! (تكة مهمة جداً) (Lecture 1 — Slide 52).'
    },
    {
      id: 'Q83', num: 83, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slide 6', type: 'MCQ',
      concept: 'Composition of Linear Transformations',
      stem: 'Which property makes linear transformations useful for building a sequence of operations?',
      options: [
        { key: 'A', text: 'Their product is independent of order.' },
        { key: 'B', text: 'Their product preserves all distances.' },
        { key: 'C', text: 'Their composition always has an inverse.' },
        { key: 'D', text: 'Their composition is itself linear.' }
      ],
      ans: 'D',
      officialExp: 'The combined map still preserves addition and scalar multiplication.',
      arExp: 'أهم ميزة في التحويلات الخطية إن تركيب أكتر من تحويل خطي ورا بعض (Composition) بيطلع هو كمان تحويل خطي نقدر نضرب مصفوفاتهم في مصفوفة واحدة! وخد بالك: ترتيب الضرب مهم (مش إبدالي) ومش لازم تحافظ على المسافات أو يكون ليها معكوس (Lecture 5 — Slide 6).'
    },
    {
      id: 'Q84', num: 84, mod: 2, chapter: 'Lecture 2 (Ch. 2)', slides: 'Slides 24–25', type: 'TF',
      concept: 'Scaling Property of Norm vs Squared Norm',
      stem: 'For any vector u, doubling u always doubles its squared norm.',
      options: [
        { key: 'True', text: 'True' },
        { key: 'False', text: 'False' }
      ],
      ans: 'False',
      officialExp: '||2u||^2=4||u||^2.',
      arExp: 'غلط! مضاعفة المتجه بتضاعف الطول (‖2u‖ = 2‖u‖)، لكن مربع الطول بيتضاعف 4 مرات مش مرتين: ‖2u‖² = 2²‖u‖² = 4‖u‖² (Lecture 2 — Slides 24–25).'
    },
    {
      id: 'Q85', num: 85, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slides 38–39', type: 'MCQ',
      concept: 'Order of Steps in Pinhole Projection',
      stem: 'Which is the correct order of steps to map one 3D vertex to a 2D image point in the pinhole model?',
      options: [
        { key: 'A', text: 'Divide by z, then subtract the camera position' },
        { key: 'B', text: 'Draw the line, then subtract the camera position' },
        { key: 'C', text: 'Subtract the camera position, then divide x and y by z' },
        { key: 'D', text: 'Round to pixels, then divide by z' }
      ],
      ans: 'C',
      officialExp: '',
      arExp: 'الترتيب الإجباري في سلايد 39: أولاً نطرح موقع الكاميرا (Subtract the camera position) عشان ننقل الأصل للكاميرا، وتانياً نقسم x و y على z (Lecture 1 — Slides 38–39).'
    },
    {
      id: 'Q86', num: 86, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slide 14', type: 'MCQ',
      concept: 'Columns of a Rotation Matrix',
      stem: 'The columns of a rotation matrix R are:',
      options: [
        { key: 'A', text: 'Unit vectors with nonzero pairwise dot products' },
        { key: 'B', text: 'An orthogonal basis of unit vectors' },
        { key: 'C', text: 'An orthogonal basis of vectors of length 2' },
        { key: 'D', text: 'Parallel vectors of unit length' }
      ],
      ans: 'B',
      officialExp: 'Rotating the standard basis preserves its lengths and right angles.',
      arExp: 'أعمدة أي مصفوفة دوران R هي صور متجهات الأساس القياسية بعد الدوران. ولأن الدوران يحافظ على الأطوال والزوايا القائمة، فالأعمدة بتكون أساس متعامد من متجهات الوحدة (An orthogonal basis of unit vectors = Orthonormal basis) وده السبب إن RᵀR = I (Lecture 5 — Slide 14).'
    },
    {
      id: 'Q87', num: 87, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 26', type: 'MCQ',
      concept: 'Computer Aided Engineering (CAE)',
      stem: 'Which application area uses computer graphics to simulate things like vehicle crashes on a computer before building real prototypes?',
      options: [
        { key: 'A', text: 'Navigation' },
        { key: 'B', text: 'Communication' },
        { key: 'C', text: 'Computer aided engineering (CAE)' },
        { key: 'D', text: 'Architecture' }
      ],
      ans: 'C',
      officialExp: '',
      arExp: 'محاكاة تصادم السيارات قبل تصنيع نماذج حقيقية مذكورة بالاسم كمثال مباشر على الهندسة بمساعدة الحاسوب Computer Aided Engineering (CAE) في سلايد 26 (Lecture 1 — Slide 26).'
    },
    {
      id: 'Q88', num: 88, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slides 48–50', type: 'MCQ',
      concept: 'Multiple Line Rasterization Conventions',
      stem: 'Why is there no single "right answer" when rasterizing a line?',
      options: [
        { key: 'A', text: 'Each convention selects pixels by the same coverage test.' },
        { key: 'B', text: 'Different coverage conventions can select different pixels.' },
        { key: 'C', text: 'The line must pass through every selected pixel\'s center.' },
        { key: 'D', text: 'Only lines with integer slopes can be rasterized accurately.' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'مفيش "إجابة واحدة صحيحة" لرسم خط على شبكة بيكسلات لأن فيه قواعد تغطية مختلفة (زي "كل بيكسل متقاطع" مقابل Diamond rule)، وكل قاعدة بتختار مجموعة بيكسلات مختلفة (Lecture 1 — Slides 48–50).'
    },
    {
      id: 'Q89', num: 89, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slide 16', type: 'MCQ',
      concept: 'Determinant Sign of Rotation vs Reflection',
      stem: 'For an orthogonal matrix Q in 2D, what are the signs of det(Q) for a rotation and a reflection, respectively?',
      options: [
        { key: 'A', text: 'Negative and positive' },
        { key: 'B', text: 'Positive and positive' },
        { key: 'C', text: 'Negative and negative' },
        { key: 'D', text: 'Positive and negative' }
      ],
      ans: 'D',
      officialExp: 'Rotation preserves orientation. Reflection reverses it.',
      arExp: 'لأي مصفوفة متعامدة Q (تحقق QᵀQ = I): محدد الدوران (Rotation) موجب (+1) لأنه يحافظ على التوجيه، ومحدد الانعكاس (Reflection) سالب (−1) لأنه يعكس التوجيه. بالترتيب: Positive and negative (Lecture 5 — Slide 16).'
    },
    {
      id: 'Q90', num: 90, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slide 46', type: 'MCQ',
      concept: 'Superposition of Frequency Components',
      stem: 'Three frequency-component images contribute 50, 12, and −7 at one pixel. What is the reconstructed value?',
      options: [
        { key: 'A', text: '45' },
        { key: 'B', text: '62' },
        { key: 'C', text: '55' },
        { key: 'D', text: '69' }
      ],
      ans: 'C',
      officialExp: '',
      arExp: 'الصورة هي مجموع مكوناتها الترددية (Superposition / Sum of frequency bands): نجمع التلات مساهمات عند البيكسل: 50 + 12 + (−7) = 55 (Lecture 3 — Slide 46).'
    },
    {
      id: 'Q91', num: 91, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slides 31–33', type: 'TF',
      concept: 'Real LCD Pixel vs Ideal Square Approximation',
      stem: 'A real LCD pixel is exactly a perfectly uniform square of light.',
      options: [
        { key: 'True', text: 'True' },
        { key: 'False', text: 'False' }
      ],
      ans: 'False',
      officialExp: '',
      arExp: 'غلط! فكرة إن البيكسل "مربع صغير متجانس الإضاءة" دي مجرد تقريب مفيد، لكن في الحقيقة بيكسل شاشة الـ LCD بيتكون من subpixels (RGB) وفراغات بينهم مش مربع متجانس بالضبط (Lecture 3 — Slides 31–33).'
    },
    {
      id: 'Q92', num: 92, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slides 35, 40', type: 'MCQ',
      concept: 'Cause of Aliasing',
      stem: 'Aliasing occurs when:',
      options: [
        { key: 'A', text: 'Sampling is insufficient' },
        { key: 'B', text: 'Sampling is perfect' },
        { key: 'C', text: 'No reconstruction exists' },
        { key: 'D', text: 'Projection fails' }
      ],
      ans: 'A',
      officialExp: '',
      arExp: 'الـ Aliasing بيحصل لما يكون أخذ العينات غير كافٍ (Sampling is insufficient / undersampling) مقارنة بسرعة تغيّر الإشارة (ترددها العالي) (Lecture 3 — Slides 35, 40).'
    },
    {
      id: 'Q93', num: 93, mod: 3, chapter: 'Lecture 3 (Ch. 3)', slides: 'Slide 42', type: 'MCQ',
      concept: 'Smooth Regions and Low Frequencies',
      stem: 'Smooth image regions correspond to:',
      options: [
        { key: 'A', text: 'High frequencies' },
        { key: 'B', text: 'Low frequencies' },
        { key: 'C', text: 'Infinite frequencies' },
        { key: 'D', text: 'No frequencies' }
      ],
      ans: 'B',
      officialExp: '',
      arExp: 'المناطق الناعمة اللي لونها بيتغير ببطء في الصورة بتقابل الترددات المنخفضة (Low frequencies)، بينما الحواف الحادة بتقابل الترددات العالية (High frequencies) (Lecture 3 — Slide 42).'
    },
    {
      id: 'Q94', num: 94, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slide 5', type: 'MCQ',
      concept: 'Applying Linearity to Combinations',
      stem: 'If f is linear, f(a) = (1, 2) and f(b) = (3, −1), what is f(2a + b)?',
      options: [
        { key: 'A', text: '(5, −3)' },
        { key: 'B', text: '(7, 0)' },
        { key: 'C', text: '(4, 1)' },
        { key: 'D', text: '(5, 3)' }
      ],
      ans: 'D',
      officialExp: '2f(a) + f(b) = (2, 4) + (3, −1) = (5, 3).',
      arExp: 'لأن f دالة خطية: f(2a + b) = 2f(a) + f(b) = 2(1, 2) + (3, −1) = (2, 4) + (3, −1) = (5, 3) (Lecture 5 — Slide 5).'
    },
    {
      id: 'Q95', num: 95, mod: 4, chapter: 'Lecture 5 (Ch. 5)', slides: 'Slide 16', type: 'MCQ',
      concept: 'Coordinate Swap Orthogonal Reflection',
      stem: 'The matrix Q swaps the two coordinates: Q(x, y) = (y, x). Which statement is true?',
      options: [
        { key: 'A', text: 'QᵀQ = I and det(Q) = −1' },
        { key: 'B', text: 'QᵀQ ≠ I and det(Q) = −1' },
        { key: 'C', text: 'QᵀQ = I and det(Q) = 1' },
        { key: 'D', text: 'QᵀQ ≠ I and det(Q) = 1' }
      ],
      ans: 'A',
      officialExp: 'The columns (0, 1) and (1, 0) are orthonormal. The determinant is 0 − 1 = −1.',
      arExp: 'المصفوفة هي Q = [[0, 1], [1, 0]] (انعكاس حول المستقيم y = x). أعمدتها متعامدة وطول كل واحد 1 إذن QᵀQ = I (متعامدة)، والمحدد det(Q) = (0)(0) − (1)(1) = −1 لأنها انعكاس (Lecture 5 — Slide 16).'
    },
    {
      id: 'Q96', num: 96, mod: 1, chapter: 'Lecture 1 (Ch. 1)', slides: 'Slide 39', type: 'TF',
      concept: 'Camera-Centered Coordinate System',
      stem: 'Subtracting the camera position expresses a point in a coordinate system whose origin is at the camera.',
      options: [
        { key: 'True', text: 'True' },
        { key: 'False', text: 'False' }
      ],
      ans: 'True',
      officialExp: '',
      arExp: 'صح! طرح إحداثيات الكاميرا c من النقطة P (يعني P − c) بينقل نقطة الأصل لموقع الكاميرا نفسه، بحيث تصبح الكاميرا عند (0,0,0) (Lecture 1 — Slide 39).'
    }
  ];

  // Pre-build search haystack once for instant zero-allocation filtering
  CG_TEST_BANK.forEach((q) => {
    q._hay = (
      q.id + ' ' + q.chapter + ' ' + q.slides + ' ' + q.concept + ' ' + q.stem + ' ' +
      q.options.map((o) => o.text || '').join(' ')
    ).toLowerCase();
  });

  // Expose globally for audit/debugging
  window.CG_TEST_BANK = CG_TEST_BANK;

  /* -------------------------------------------------------------------------
     3. SMOOTH OUTWARD MULTI-WAVE NON-BLOCKING THEME ENGINE (1050ms)
     Sibling-isolated data-theme on #page-root & .theme-wave-layer so dark/light
     rules NEVER bleed across themes during transition.
     ------------------------------------------------------------------------- */
  let currentTheme = 'light';
  let activeWaves = [];
  let waveZ = 9990;

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return (saved === 'dark' || saved === 'light') ? saved : 'light';
    } catch (_) {
      return 'light';
    }
  }

  function applyThemeIcons(theme, scopeEl) {
    const root = scopeEl || document;
    root.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.textContent = theme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', theme === 'dark' ? 'التبديل للوضع النهاري' : 'التبديل للوضع الليلي');
      btn.setAttribute('title', theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي');
    });
  }

  function applyBaseTheme(theme) {
    const isDark = theme === 'dark';
    const t = isDark ? 'dark' : 'light';
    const pageRoot = document.getElementById('page-root');
    const progBar = document.getElementById('cg-read-progress');
    const backBtn = document.getElementById('cg-back-top');

    // Keep html clean (no data-theme on html so dark ancestor never bleeds into light wave!)
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.style.backgroundColor = isDark ? '#241612' : '#f9f4f1';
    document.body.style.backgroundColor = isDark ? '#241612' : '#f9f4f1';

    if (pageRoot) {
      pageRoot.classList.add('theme-snap');
      pageRoot.setAttribute('data-theme', t);
    }
    if (progBar) progBar.setAttribute('data-theme', t);
    if (backBtn) backBtn.setAttribute('data-theme', t);

    applyThemeIcons(t);

    if (pageRoot) {
      void pageRoot.offsetWidth;
      pageRoot.classList.remove('theme-snap');
    }
  }

  function flushWaves() {
    if (!activeWaves.length) return;
    activeWaves.forEach((w) => {
      try { w.anim.cancel(); } catch (_) {}
      w.layer.remove();
    });
    activeWaves = [];
    applyBaseTheme(currentTheme);
  }

  function syncWaveScroll() {
    const pageRoot = document.getElementById('page-root');
    if (!activeWaves.length || !pageRoot) return;
    const top = pageRoot.getBoundingClientRect().top;
    for (let i = 0; i < activeWaves.length; i++) {
      activeWaves[i].inner.style.transform = `translateY(${top}px)`;
    }
  }

  function toggleThemeSmooth(btn) {
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    currentTheme = nextTheme;
    try { localStorage.setItem(THEME_KEY, nextTheme); } catch (_) {}

    const pageRoot = document.getElementById('page-root');
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !pageRoot || typeof Element.prototype.animate !== 'function') {
      flushWaves();
      applyBaseTheme(nextTheme);
      return;
    }

    const rootRect = pageRoot.getBoundingClientRect();
    const btnRect = btn ? btn.getBoundingClientRect() : null;
    const cx = (btnRect ? btnRect.left + btnRect.width / 2 : window.innerWidth / 2) - rootRect.left;
    const cy = btnRect ? btnRect.top + btnRect.height / 2 : 24;
    const endRadius = Math.hypot(
      Math.max(cx, rootRect.width - cx),
      Math.max(cy, window.innerHeight - cy)
    ) + 24;

    const realSidebar = pageRoot.querySelector('.view-panel.active .editorial-sidebar');
    const realSidebarTop = realSidebar ? realSidebar.getBoundingClientRect().top : null;

    const clone = pageRoot.cloneNode(true);
    clone.removeAttribute('id');
    clone.removeAttribute('data-theme');
    clone.className = 'theme-wave-inner';
    clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));

    // Preserve live form fields inside clone
    const realFields = pageRoot.querySelectorAll('input, textarea, select');
    const cloneFields = clone.querySelectorAll('input, textarea, select');
    for (let i = 0; i < realFields.length; i++) {
      if (!cloneFields[i]) continue;
      if (realFields[i].type === 'checkbox') cloneFields[i].checked = realFields[i].checked;
      else cloneFields[i].value = realFields[i].value;
    }

    applyThemeIcons(nextTheme, clone);
    applyThemeIcons(nextTheme);

    const layer = document.createElement('div');
    layer.className = 'theme-wave-layer';
    layer.setAttribute('data-theme', nextTheme);
    layer.style.left = rootRect.left + 'px';
    layer.style.width = rootRect.width + 'px';
    layer.style.zIndex = String(++waveZ);
    layer.style.clipPath = `circle(0px at ${cx}px ${cy}px)`;
    clone.style.transform = `translateY(${rootRect.top}px)`;
    layer.appendChild(clone);
    document.body.appendChild(layer);

    if (realSidebarTop !== null) {
      const cloneSidebar = clone.querySelector('.view-panel.active .editorial-sidebar');
      if (cloneSidebar) {
        const delta = realSidebarTop - cloneSidebar.getBoundingClientRect().top;
        if (Math.abs(delta) > 0.5) {
          cloneSidebar.style.transform = `translateY(${delta}px)`;
        }
      }
    }

    if (activeWaves.length >= 6) {
      const oldest = activeWaves.shift();
      try { oldest.anim.cancel(); } catch (_) {}
      oldest.layer.remove();
    }

    const anim = layer.animate(
      [
        { clipPath: `circle(0px at ${cx}px ${cy}px)` },
        { clipPath: `circle(${endRadius}px at ${cx}px ${cy}px)` }
      ],
      {
        duration: 1050,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        fill: 'forwards'
      }
    );

    const waveObj = { layer, inner: clone, theme: nextTheme, anim };
    activeWaves.push(waveObj);

    anim.onfinish = () => {
      const idx = activeWaves.indexOf(waveObj);
      if (idx === -1) return;
      applyBaseTheme(waveObj.theme);
      const toRemove = activeWaves.splice(0, idx + 1);
      applyThemeIcons(currentTheme);
      requestAnimationFrame(() => {
        toRemove.forEach((w) => w.layer.remove());
      });
    };
  }

  /* -------------------------------------------------------------------------
     4. TAB SWITCHING, HASH ROUTING, ROADMAP & READING PROGRESS
     ------------------------------------------------------------------------- */
  const TAB_ORDER = [
    { id: 'panel-orientation', title: 'الخريطة ونطاق المنهج', sub: '00 • ORIENTATION' },
    { id: 'panel-mod1', title: 'مقدمة، إسقاط، ورسم الخطوط', sub: '01 • LEC 1 (30 Qs)' },
    { id: 'panel-mod2', title: 'مراجعة الجبر الخطي', sub: '02 • LEC 2 (25 Qs)' },
    { id: 'panel-mod3', title: 'المثلثات، العينات، والـ Aliasing', sub: '03 • LEC 3 (26 Qs)' },
    { id: 'panel-mod4', title: 'التحويلات المكانية والمصفوفات', sub: '04 • LEC 5 (15 Qs)' },
    { id: 'panel-review', title: 'المراجعة السريعة النهائية', sub: '05 • RAPID REVIEW' },
    { id: 'panel-practice', title: 'بنك الأسئلة الكامل (96 سؤال)', sub: '06 • FULL PRACTICE' }
  ];

  function activateTab(panelId, scrollTargetId, pushHash) {
    const panels = document.querySelectorAll('.view-panel');
    const tabs = document.querySelectorAll('.nav-tab[data-target]');
    const exists = document.getElementById(panelId);
    const targetId = exists ? panelId : 'panel-orientation';

    panels.forEach((p) => p.classList.toggle('active', p.id === targetId));
    tabs.forEach((t) => {
      const isAct = t.getAttribute('data-target') === targetId;
      t.classList.toggle('active', isAct);
      t.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    // Defer Practice DOM rendering until first visit (saves 500+ DOM nodes on boot)
    if (targetId === 'panel-practice' && !practiceMounted) {
      practiceMounted = true;
      if (scrollTargetId && scrollTargetId.startsWith('tb-Q')) {
        const targetQid = scrollTargetId.slice(3);
        const idx = CG_TEST_BANK.findIndex((q) => q.id === targetQid);
        if (idx >= state.pageSize) state.pageSize = idx + 5;
      }
      renderPracticeList();
    }

    if (pushHash !== false) {
      const hashStr = scrollTargetId ? `#${targetId}:${scrollTargetId}` : `#${targetId}`;
      try { history.replaceState(null, '', hashStr); } catch (_) {}
    }

    if (scrollTargetId) {
      const el = document.getElementById(scrollTargetId);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
        return;
      }
    }
    const navWrap = document.getElementById('main-nav-anchor');
    if (navWrap && pushHash !== false) {
      const top = navWrap.getBoundingClientRect().top + window.scrollY - 10;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
    updateReadProgress();
  }

  window.cgGoTab = function (panelId, sectionId) {
    activateTab(panelId, sectionId || null, true);
  };

  function buildRoadmap() {
    const host = document.getElementById('cg-winding-roadmap');
    if (!host) return;

    const stations = [
      {
        num: '01',
        panel: 'panel-mod1',
        title: 'الوحدة 01 — مقدمة الجرافيكس والإسقاط ورسم الخطوط',
        meta: 'LECTURE 1 (SLIDES 1–55) • 30 TEST BANK Qs',
        sub: 'تعريف الجرافيكس، الفرق بين النمذجة والرندر، إسقاط الكاميرا، ورسم الخطوط على البيكسلات.'
      },
      {
        num: '02',
        panel: 'panel-mod2',
        title: 'الوحدة 02 — مراجعة الجبر الخطي',
        meta: 'LECTURE 2 (SLIDES 1–61) • 25 TEST BANK Qs',
        sub: 'المتجهات، الطول، الضرب الداخلي، الدوال الخطية، والأساس المتعامد المعياري.'
      },
      {
        num: '03',
        panel: 'panel-mod3',
        title: 'الوحدة 03 — رسم المثلثات وأخذ العينات',
        meta: 'LECTURE 3 (SLIDES 1–79) • 26 TEST BANK Qs',
        sub: 'مراحل الرسم الستة، التغطية والحجب، مركز البيكسل وقاعدة Top-Left، الترددات والـ Aliasing.'
      },
      {
        num: '04',
        panel: 'panel-mod4',
        title: 'الوحدة 04 — التحويلات المكانية (سلايد 1–16 فقط)',
        meta: 'CHAPTER 5 (SLIDES 1–16 ONLY) • 15 TEST BANK Qs',
        sub: 'التحويلات الخطية، الإزاحة، مصفوفات الدوران في 2D و 3D، والانعكاس وإشارة المحدد.'
      },
      {
        num: '05',
        panel: 'panel-review',
        title: 'المراجعة السريعة ليلة الامتحان',
        meta: 'RAPID REVIEW • FORMULAS &amp; DISTINCTIONS',
        sub: 'القوانين المختصرة، الفروقات السريعة، الترتيبات الإجبارية، وكلمات لقط الإجابة.'
      }
    ];

    function curveSvg(fromSide, toSide) {
      const x1 = fromSide === 'center' ? 300 : fromSide === 'right' ? 460 : 140;
      const x2 = toSide === 'center' ? 300 : toSide === 'right' ? 460 : 140;
      const d = `M ${x1} 0 C ${x1} 45, ${x2} 45, ${x2} 90`;
      return (
        `<svg class="wt-road-seg" viewBox="0 0 600 90" preserveAspectRatio="none" aria-hidden="true">` +
        `<path d="${d}" fill="none" stroke="var(--border-main)" stroke-width="18" stroke-linecap="round"/>` +
        `<path d="${d}" fill="none" stroke="var(--secondary)" stroke-width="13" stroke-linecap="round"/>` +
        `<path d="${d}" fill="none" stroke="var(--primary)" stroke-width="2.2" stroke-dasharray="7 7" stroke-linecap="round"/>` +
        `</svg>`
      );
    }

    let html = `
      <div class="wt-journey">
        <div class="wt-header">
          <div class="wt-kicker">STUDY SEQUENCE • PREREQUISITE-ORDERED PATH</div>
          <h3 class="wt-heading">Final Exam Roadmap</h3>
        </div>
        <button type="button" class="wt-start-btn" onclick="cgGoTab('panel-mod1')">START • المحاضرة الأولى ↗</button>
    `;

    let prevSide = 'center';
    stations.forEach((st, idx) => {
      const side = idx % 2 === 0 ? 'right' : 'left';
      html += curveSvg(prevSide, side);
      html += `
        <div class="wt-station-row side-${side}">
          <button type="button" class="wt-card ${st.num === '05' ? 'is-practical' : ''}" onclick="cgGoTab('${st.panel}')">
            <span class="wt-badge">${st.num}</span>
            <span class="wt-card-body">
              <span class="wt-card-top">
                <span class="wt-card-title">${st.title}</span>
              </span>
              <span class="wt-card-meta">${st.meta}</span>
              <span class="wt-card-sub">${st.sub}</span>
              <span class="wt-card-go">افتح المحطة الآن ↗</span>
            </span>
          </button>
        </div>
      `;
      prevSide = side;
    });

    html += curveSvg(prevSide, 'center');
    html += `
        <button type="button" class="wt-finish-card" onclick="cgGoTab('panel-practice')">
          <span>
            <span class="wt-finish-title">المحطة 06 — بنك الأسئلة الكامل للتدريب المستقل (96 سؤال)</span>
            <span class="wt-finish-sub">ALL 96 VERBATIM TEST BANK QUESTIONS (Q01–Q96) • ANSWERS HIDDEN BY DEFAULT</span>
          </span>
          <span class="wt-finish-icon">★</span>
        </button>
      </div>
    `;
    host.innerHTML = html;
  }

  /* -------------------------------------------------------------------------
     5. STAGE 6: INTERACTIVE 96-QUESTION TEST BANK ENGINE (PROGRESSIVE RENDER)
     ------------------------------------------------------------------------- */
  const PAGE_STEP = 20;
  let practiceMounted = false;
  let state = {
    answers: {},    // { Q01: 'D', ... }
    revealed: {},   // { Q01: true, ... }
    filterMod: 'all',
    filterType: 'all',
    filterStatus: 'all',
    search: '',
    pageSize: PAGE_STEP
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          state.answers = parsed.answers || {};
          state.revealed = parsed.revealed || {};
        }
      }
    } catch (_) {}
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify({
        answers: state.answers,
        revealed: state.revealed
      }));
    } catch (_) {}
  }

  function computeStats() {
    let answered = 0;
    let correct = 0;
    CG_TEST_BANK.forEach((q) => {
      const picked = state.answers[q.id];
      if (picked) {
        answered++;
        if (picked === q.ans) correct++;
      }
    });
    return { total: CG_TEST_BANK.length, answered, correct };
  }

  function updateGlobalScoreCounters() {
    const s = computeStats();
    const topEl = document.getElementById('top-progress-counter');
    if (topEl) {
      topEl.textContent = `PRACTICE: ${s.answered} / ${s.total} ANSWERED • SCORE: ${s.correct}`;
    }
    const barEl = document.getElementById('practice-score-summary');
    if (barEl) {
      const pct = s.total ? Math.round((s.answered / s.total) * 100) : 0;
      const acc = s.answered ? Math.round((s.correct / s.answered) * 100) : 0;
      barEl.innerHTML = `
        <div class="cg-prog-row">
          <span>تم حل <strong>${s.answered}</strong> من <strong>${s.total}</strong> (${pct}%)</span>
          <span>الإجابات الصحيحة: <strong>${s.correct}</strong> (${acc}%)</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      `;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function matchesFilters(q) {
    if (state.filterMod !== 'all' && String(q.mod) !== state.filterMod) return false;
    if (state.filterType !== 'all' && q.type !== state.filterType) return false;
    if (state.filterStatus === 'unanswered' && state.answers[q.id]) return false;
    if (state.filterStatus === 'wrong') {
      const a = state.answers[q.id];
      if (!a || a === q.ans) return false;
    }
    if (state.filterStatus === 'answered' && !state.answers[q.id]) return false;
    if (state.search.trim()) {
      const needle = state.search.trim().toLowerCase();
      if (!q._hay.includes(needle)) return false;
    }
    return true;
  }

  function renderQuestionCard(q) {
    const picked = state.answers[q.id] || null;
    const isRevealed = Boolean(state.revealed[q.id]);
    const showResult = Boolean(picked) || isRevealed;

    let cardClass = 'q-card cg-practice-card';
    if (picked) {
      cardClass += picked === q.ans ? ' is-correct' : ' is-wrong';
    }

    const optsHtml = q.options
      .map((opt) => {
        let btnClass = 'opt-btn cg-opt-ltr';
        let badge = '';
        if (showResult) {
          if (picked === opt.key && opt.key === q.ans) {
            btnClass += ' selected-correct';
            badge = '✓';
          } else if (picked === opt.key && opt.key !== q.ans) {
            btnClass += ' selected-wrong';
            badge = '✕';
          } else if (opt.key === q.ans) {
            btnClass += ' reveal-correct';
            badge = '✓';
          }
        }
        const labelHtml = opt.html
          ? `<span class="cg-opt-key">${opt.key})</span> ${opt.html}`
          : q.type === 'TF'
          ? `<span class="cg-opt-text">${escapeHtml(opt.text)}</span>`
          : `<span class="cg-opt-key">${opt.key})</span> <span class="cg-opt-text">${escapeHtml(opt.text)}</span>`;

        return `
          <button type="button" class="${btnClass}" data-qid="${q.id}" data-opt="${opt.key}">
            <span class="cg-opt-inner">${labelHtml}</span>
            <span class="cg-opt-mark">${badge}</span>
          </button>
        `;
      })
      .join('');

    const diagramHtml = q.diagram
      ? `<figure class="slide-fig cg-q-diagram"><img src="${q.diagram}" alt="Diagram for ${q.id}" width="420" height="270" loading="lazy" decoding="async"></figure>`
      : '';

    const officialAnsObj = q.options.find((o) => o.key === q.ans);
    const officialAnsDisplay = officialAnsObj
      ? officialAnsObj.html
        ? `${q.ans}) ${officialAnsObj.html}`
        : q.type === 'TF'
        ? escapeHtml(officialAnsObj.text)
        : `${q.ans}) ${escapeHtml(officialAnsObj.text)}`
      : q.ans;

    const officialNoteHtml = q.officialExp
      ? `<div class="cg-official-note"><strong class="font-meta">OFFICIAL TEST BANK NOTE:</strong> <span class="font-en">${escapeHtml(q.officialExp)}</span></div>`
      : '';

    const revealLabel = isRevealed
      ? 'إخفاء الإجابة والشرح ▲'
      : 'إظهار الإجابة الرسمية والشرح ▼';

    return `
      <article class="${cardClass}" id="tb-${q.id}" data-qcard="${q.id}">
        <div class="cg-q-head">
          <div class="cg-q-badges">
            <span class="source-tag">${q.id}</span>
            <span class="cg-meta-chip">${q.type === 'TF' ? 'TRUE / FALSE' : 'MCQ'}</span>
            <span class="cg-meta-chip">${escapeHtml(q.chapter)} • ${escapeHtml(q.slides)}</span>
          </div>
          <span class="cg-concept-pill">${escapeHtml(q.concept)}</span>
        </div>

        <p class="q-stem font-en cg-q-stem">${escapeHtml(q.stem)}</p>
        ${diagramHtml}

        <div class="q-options">${optsHtml}</div>

        <div class="cg-q-actions">
          <button type="button" class="btn-editorial ${isRevealed ? '' : 'primary'}" data-reveal="${q.id}">
            ${revealLabel}
          </button>
          ${picked ? `<button type="button" class="btn-editorial" data-clear="${q.id}">إعادة المحاولة</button>` : ''}
        </div>

        <div class="q-exp-drawer ${isRevealed ? 'open' : ''}">
          <div class="cg-ans-banner">
            <span class="cg-ans-tag font-meta">OFFICIAL ANSWER (test_bank-1.pdf)</span>
            <div class="font-en cg-ans-val">${officialAnsDisplay}</div>
          </div>
          ${officialNoteHtml}
          <div class="cg-ar-exp">
            <strong>الشرح المبسط (مستند للمحاضرة):</strong> ${escapeHtml(q.arExp)}
          </div>
          <div class="cg-source-line font-meta">
            SOURCE: test_bank-1.pdf (${q.id}) • ${escapeHtml(q.chapter)} — ${escapeHtml(q.slides)}
          </div>
        </div>
      </article>
    `;
  }

  function renderJumpGrid(filtered) {
    const grid = document.getElementById('cg-jump-grid');
    if (!grid) return;
    grid.innerHTML = filtered
      .map((q) => {
        const a = state.answers[q.id];
        let cls = 'cg-jump-pill';
        if (a) cls += a === q.ans ? ' is-right' : ' is-wrong';
        else if (state.revealed[q.id]) cls += ' is-seen';
        return `<a href="#tb-${q.id}" class="${cls}" data-jump="${q.id}">${q.id}</a>`;
      })
      .join('');
  }

  function renderPracticeList() {
    const list = document.getElementById('cg-practice-list');
    const countEl = document.getElementById('cg-filter-count');
    const moreWrap = document.getElementById('cg-load-more-wrap');
    if (!list) return;

    const filtered = CG_TEST_BANK.filter(matchesFilters);
    renderJumpGrid(filtered);

    if (!filtered.length) {
      if (countEl) countEl.textContent = `المعروض الآن: 0 من ${CG_TEST_BANK.length} سؤالاً`;
      list.innerHTML = `<div class="callout-box">لا توجد أسئلة مطابقة للفلاتر الحالية — جرّب إعادة ضبط البحث أو اختيار "الكل (96)".</div>`;
      if (moreWrap) moreWrap.innerHTML = '';
      updateGlobalScoreCounters();
      return;
    }

    const visibleSlice = filtered.slice(0, state.pageSize);
    if (countEl) {
      countEl.textContent = filtered.length > visibleSlice.length
        ? `المعروض الآن: ${visibleSlice.length} من ${filtered.length} سؤالاً (الإجمالي ${CG_TEST_BANK.length})`
        : `المعروض الآن: ${filtered.length} من ${CG_TEST_BANK.length} سؤالاً`;
    }

    list.innerHTML = visibleSlice.map(renderQuestionCard).join('');

    if (moreWrap) {
      const remaining = filtered.length - visibleSlice.length;
      if (remaining > 0) {
        const nextBatch = Math.min(PAGE_STEP, remaining);
        moreWrap.innerHTML = `
          <div class="cg-load-more-bar">
            <button type="button" id="cg-load-next" class="btn-editorial primary">عرض ${nextBatch} سؤالاً إضافياً</button>
            <button type="button" id="cg-load-all" class="btn-editorial">عرض كل المتبقي (${remaining})</button>
          </div>
        `;
      } else {
        moreWrap.innerHTML = '';
      }
    }
    updateGlobalScoreCounters();
  }

  function updateSingleCard(qid) {
    const q = CG_TEST_BANK.find((item) => item.id === qid);
    const oldEl = document.getElementById('tb-' + qid);
    if (!q || !oldEl) return;
    const temp = document.createElement('div');
    temp.innerHTML = renderQuestionCard(q).trim();
    const fresh = temp.firstElementChild;
    oldEl.replaceWith(fresh);
    updateGlobalScoreCounters();
    renderJumpGrid(CG_TEST_BANK.filter(matchesFilters));
  }

  function bindPracticeEvents() {
    const list = document.getElementById('cg-practice-list');
    if (list) {
      list.addEventListener('click', (e) => {
        const optBtn = e.target.closest('button[data-qid][data-opt]');
        if (optBtn) {
          const qid = optBtn.getAttribute('data-qid');
          const opt = optBtn.getAttribute('data-opt');
          state.answers[qid] = opt;
          state.revealed[qid] = true;
          saveProgress();
          updateSingleCard(qid);
          return;
        }
        const revBtn = e.target.closest('button[data-reveal]');
        if (revBtn) {
          const qid = revBtn.getAttribute('data-reveal');
          state.revealed[qid] = !state.revealed[qid];
          saveProgress();
          updateSingleCard(qid);
          return;
        }
        const clrBtn = e.target.closest('button[data-clear]');
        if (clrBtn) {
          const qid = clrBtn.getAttribute('data-clear');
          delete state.answers[qid];
          delete state.revealed[qid];
          saveProgress();
          updateSingleCard(qid);
        }
      });
    }

    document.querySelectorAll('[data-filter-mod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filterMod = btn.getAttribute('data-filter-mod');
        state.pageSize = PAGE_STEP;
        document.querySelectorAll('[data-filter-mod]').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        renderPracticeList();
      });
    });

    document.querySelectorAll('[data-filter-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filterType = btn.getAttribute('data-filter-type');
        state.pageSize = PAGE_STEP;
        document.querySelectorAll('[data-filter-type]').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        renderPracticeList();
      });
    });

    document.querySelectorAll('[data-filter-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filterStatus = btn.getAttribute('data-filter-status');
        state.pageSize = PAGE_STEP;
        document.querySelectorAll('[data-filter-status]').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        renderPracticeList();
      });
    });

    const filterSelect = document.getElementById('cg-quick-filter');
    if (filterSelect) {
      filterSelect.addEventListener('change', () => {
        const val = filterSelect.value;
        state.filterType = 'all';
        state.filterStatus = 'all';
        state.pageSize = PAGE_STEP;
        if (val === 'MCQ' || val === 'TF') state.filterType = val;
        else if (val === 'unanswered' || val === 'wrong') state.filterStatus = val;
        renderPracticeList();
      });
    }

    const searchInput = document.getElementById('cg-practice-search');
    if (searchInput) {
      let searchTimer = null;
      searchInput.addEventListener('input', () => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
          state.search = searchInput.value;
          state.pageSize = PAGE_STEP;
          renderPracticeList();
        }, 140);
      });
    }

    const moreWrap = document.getElementById('cg-load-more-wrap');
    if (moreWrap) {
      moreWrap.addEventListener('click', (e) => {
        if (e.target.closest('#cg-load-next')) {
          state.pageSize += PAGE_STEP;
          renderPracticeList();
        } else if (e.target.closest('#cg-load-all')) {
          state.pageSize = CG_TEST_BANK.length;
          renderPracticeList();
        }
      });
    }

    // Smart Quick Jump: automatically expands pagination if target Q is beyond current page
    const jumpGrid = document.getElementById('cg-jump-grid');
    if (jumpGrid) {
      jumpGrid.addEventListener('click', (e) => {
        const link = e.target.closest('a[data-jump]');
        if (!link) return;
        const qid = link.getAttribute('data-jump');
        if (!document.getElementById('tb-' + qid)) {
          e.preventDefault();
          const filtered = CG_TEST_BANK.filter(matchesFilters);
          const idx = filtered.findIndex((q) => q.id === qid);
          if (idx >= 0) {
            state.pageSize = Math.max(state.pageSize, idx + 5);
            renderPracticeList();
            const targetEl = document.getElementById('tb-' + qid);
            if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    const revealAllBtn = document.getElementById('cg-reveal-visible');
    if (revealAllBtn) {
      revealAllBtn.addEventListener('click', () => {
        CG_TEST_BANK.filter(matchesFilters).forEach((q) => { state.revealed[q.id] = true; });
        saveProgress();
        renderPracticeList();
      });
    }

    const hideAllBtn = document.getElementById('cg-hide-visible');
    if (hideAllBtn) {
      hideAllBtn.addEventListener('click', () => {
        CG_TEST_BANK.filter(matchesFilters).forEach((q) => { delete state.revealed[q.id]; });
        saveProgress();
        renderPracticeList();
      });
    }

    const resetBtn = document.getElementById('cg-reset-progress');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.answers = {};
        state.revealed = {};
        saveProgress();
        renderPracticeList();
        updateGlobalScoreCounters();
      });
    }
  }

  /* -------------------------------------------------------------------------
     6. ABOUT AHMED ALI: AMEEN INTERACTION & ANIMATED WHATSAPP FEEDBACK
     ------------------------------------------------------------------------- */
  function bindAboutPage() {
    // Ameen subtle celebration interaction
    const ameenBtn = document.getElementById('cg-ameen-btn');
    const ameenReply = document.getElementById('cg-ameen-reply');
    if (ameenBtn) {
      ameenBtn.addEventListener('click', () => {
        ameenBtn.classList.remove('is-popped');
        void ameenBtn.offsetWidth;
        ameenBtn.classList.add('is-popped');
        ameenBtn.textContent = 'آمين يا رب ✦';
        if (ameenReply) {
          ameenReply.textContent = 'آمين يا رب العالمين.. ربنا يوفقك ويفتحها عليك ويجعل الامتحان سهل وبسيط!';
          ameenReply.classList.add('visible');
        }
        // Spawn 6 lightweight floating Gazette stars
        const burst = document.getElementById('cg-ameen-burst');
        if (burst) {
          burst.innerHTML = '';
          for (let i = 0; i < 6; i++) {
            const sp = document.createElement('span');
            sp.className = 'cg-spark';
            sp.textContent = i % 2 === 0 ? '✦' : '★';
            sp.style.setProperty('--dx', ((i - 2.5) * 28) + 'px');
            sp.style.setProperty('--dy', (-38 - (i % 3) * 18) + 'px');
            burst.appendChild(sp);
          }
        }
      });
    }

    // Category chips
    let selectedTopic = 'تعديل في الشرح';
    document.querySelectorAll('[data-wa-topic]').forEach((chip) => {
      chip.addEventListener('click', () => {
        selectedTopic = chip.getAttribute('data-wa-topic');
        document.querySelectorAll('[data-wa-topic]').forEach((c) => c.classList.toggle('active', c === chip));
      });
    });

    // Animated WhatsApp Send -> 01212173938 (Egypt +20 -> 201212173938)
    const waForm = document.getElementById('cg-wa-form');
    const waMsg = document.getElementById('cg-wa-message');
    const waMeta = document.getElementById('cg-wa-meta');
    const waBtn = document.getElementById('cg-wa-send-btn');
    const waStatus = document.getElementById('cg-wa-status');

    if (waForm && waMsg && waBtn) {
      waForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = waMsg.value.trim();
        if (!text) {
          waMsg.classList.remove('is-shake');
          void waMsg.offsetWidth;
          waMsg.classList.add('is-shake');
          waMsg.focus();
          if (waStatus) {
            waStatus.textContent = 'اكتب رسالتك أو التعديل الأول علشان نجهّزها على واتساب.';
            waStatus.className = 'cg-wa-status show is-warn';
          }
          return;
        }

        const extra = waMeta ? waMeta.value.trim() : '';
        const lines = [
          'السلام عليكم يا أحمد، بخصوص موقع مراجعة Computer Graphics:',
          `• النوع: ${selectedTopic}`
        ];
        if (extra) lines.push(`• الاسم / رقم السؤال: ${extra}`);
        lines.push(`• التفاصيل: ${text}`);
        const waUrl = 'https://wa.me/201212173938?text=' + encodeURIComponent(lines.join('\n'));

        // Trigger button launch animation first, then open WhatsApp smoothly
        waBtn.classList.remove('is-sending');
        void waBtn.offsetWidth;
        waBtn.classList.add('is-sending');
        const labelEl = waBtn.querySelector('.cg-wa-btn-label');
        if (labelEl) labelEl.textContent = 'جاري فتح واتساب... ✓';
        if (waStatus) {
          waStatus.textContent = 'تم تجهيز رسالتك! هيفتح شات الواتساب مع أحمد حالاً...';
          waStatus.className = 'cg-wa-status show is-ok';
        }

        setTimeout(() => {
          window.open(waUrl, '_blank', 'noopener,noreferrer');
          setTimeout(() => {
            waBtn.classList.remove('is-sending');
            if (labelEl) labelEl.textContent = 'إرسال إلى واتساب';
          }, 900);
        }, 620);
      });
    }
  }

  /* -------------------------------------------------------------------------
     7. READING PROGRESS BAR & BACK TO TOP
     ------------------------------------------------------------------------- */
  function updateReadProgress() {
    const fill = document.getElementById('cg-read-progress-fill');
    const backBtn = document.getElementById('cg-back-top');
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (fill) {
      fill.style.width = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) + '%';
    }
    if (backBtn) {
      backBtn.classList.toggle('visible', scrollTop > 420);
    }
  }

  /* -------------------------------------------------------------------------
     8. BOOTSTRAP ON DOM READY
     ------------------------------------------------------------------------- */
  function init() {
    currentTheme = getSavedTheme();
    applyBaseTheme(currentTheme);

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => toggleThemeSmooth(btn));
    });

    document.querySelectorAll('.nav-tab[data-target]').forEach((tab) => {
      tab.addEventListener('click', () => {
        flushWaves();
        activateTab(tab.getAttribute('data-target'), null, true);
      });
    });

    const backBtn = document.getElementById('cg-back-top');
    if (backBtn) {
      backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    let scrollRaf = false;
    window.addEventListener('scroll', () => {
      syncWaveScroll();
      if (!scrollRaf) {
        scrollRaf = true;
        requestAnimationFrame(() => {
          updateReadProgress();
          scrollRaf = false;
        });
      }
    }, { passive: true });
    window.addEventListener('resize', () => { flushWaves(); updateReadProgress(); }, { passive: true });

    buildRoadmap();
    loadProgress();
    bindPracticeEvents();
    bindAboutPage();
    updateGlobalScoreCounters();

    // Restore hash if present
    const rawHash = (window.location.hash || '').replace(/^#/, '');
    if (rawHash) {
      const parts = rawHash.split(':');
      if (document.getElementById(parts[0])) {
        activateTab(parts[0], parts[1] || null, false);
      } else if (rawHash.startsWith('tb-Q')) {
        activateTab('panel-practice', rawHash, false);
      } else {
        activateTab('panel-orientation', null, false);
      }
    } else {
      activateTab('panel-orientation', null, false);
    }
    updateReadProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
