import { useRef, useState } from 'react';
import { validateExperiment } from '../../lib/experimentForm.js';
import { CATEGORIES, STATUSES } from '../../lib/options.js';
import Button from '../ui/Button.jsx';
import SelectField from '../ui/SelectField.jsx';
import TextField from '../ui/TextField.jsx';
import ExperimentItem from './ExperimentItem.jsx';

// 등록과 수정 페이지가 함께 쓰는 폼입니다. 무엇을 저장할지는 onSubmit으로 받은 함수가 정합니다.
// initialValues는 폼이 처음 나타날 때 한 번만 쓰이고, 그 뒤의 입력값은 values state가 갖습니다.
export default function ExperimentForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  const formRef = useRef(null);
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // 오류는 values에서 계산할 수 있으므로 state로 따로 두지 않습니다.
  const errors = validateExperiment(values);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const invalidNames = Object.keys(errors);
    if (invalidNames.length > 0) {
      setTouched(Object.fromEntries(Object.keys(values).map((name) => [name, true])));
      formRef.current.elements.namedItem(invalidNames[0]).focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');
    try {
      // 성공하면 onSubmit이 다른 페이지로 이동하므로 이 폼은 사라집니다.
      await onSubmit(values);
    } catch (error) {
      setSubmitError(error.message);
      setIsSubmitting(false);
    }
  }

  // 입력칸마다 똑같이 필요한 props를 모읍니다. 오류는 한 번 다녀간 칸에만 보여 줍니다.
  function fieldProps(name) {
    return {
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
      error: touched[name] ? errors[name] : undefined,
    };
  }

  const preview = {
    ...values,
    title: values.title || '제목을 입력하면 여기에 보입니다',
    question: values.question || '질문을 입력하면 여기에 보입니다',
  };

  return (
    <div className="form-layout">
      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        <fieldset disabled={isSubmitting}>
          <TextField label="제목" required hint="100자 이내" {...fieldProps('title')} />

          <div className="field-row">
            <SelectField
              label="분류"
              name="category"
              options={CATEGORIES}
              value={values.category}
              onChange={handleChange}
            />
            <SelectField
              label="진행 상태"
              name="status"
              options={STATUSES}
              value={values.status}
              onChange={handleChange}
            />
          </div>

          <TextField
            label="연구 질문"
            required
            multiline
            rows={3}
            hint="무엇이 궁금해서 시작한 실험인가요?"
            {...fieldProps('question')}
          />
          <TextField
            label="비교할 조건"
            multiline
            rows={4}
            hint="체형, 소재, 치수, 사용한 모델과 프롬프트처럼 결과에 영향을 주는 조건"
            {...fieldProps('conditions')}
          />
          <TextField
            label="전문가의 판단"
            multiline
            rows={4}
            hint="어떤 선이나 내용을 왜 고쳤는지"
            {...fieldProps('judgment')}
          />
          <TextField
            label="결과와 발견"
            required={values.status === 'done'}
            multiline
            rows={4}
            hint="실제로 해 본 내용만 적습니다."
            {...fieldProps('result')}
          />

          {submitError && (
            <p className="form-error" role="alert">
              {submitError}
            </p>
          )}

          <div className="actions">
            <Button type="submit" isLoading={isSubmitting}>
              {isSubmitting ? '저장하는 중' : submitLabel}
            </Button>
            <Button variant="secondary" onClick={onCancel}>
              취소
            </Button>
          </div>
        </fieldset>
      </form>

      <aside className="preview" aria-label="목록 미리보기">
        <p className="micro">PREVIEW</p>
        <p>목록에는 이렇게 보입니다.</p>
        <ExperimentItem experiment={preview} />
      </aside>
    </div>
  );
}
