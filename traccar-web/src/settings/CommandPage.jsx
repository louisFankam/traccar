import { useState } from 'react';
import EditPage from '../ui/EditPage';
import FormSection from '../ui/FormSection';
import { TextField } from '@mui/material';
import { useTranslation } from '../common/components/LocalizationProvider';
import BaseCommandView from './components/BaseCommandView';

const CommandPage = () => {
  const t = useTranslation();

  const [item, setItem] = useState();

  const validate = () => item && item.type;

  return (
    <EditPage
      endpoint="commands"
      item={item}
      setItem={setItem}
      validate={validate}
      title={t('sharedSavedCommand')}
    >
      {item && (
        <FormSection title={t('sharedRequired')}>
          <TextField
            value={item.description || ''}
            onChange={(event) => setItem({ ...item, description: event.target.value })}
            label={t('sharedDescription')}
          />
          <BaseCommandView item={item} setItem={setItem} />
        </FormSection>
      )}
    </EditPage>
  );
};

export default CommandPage;
