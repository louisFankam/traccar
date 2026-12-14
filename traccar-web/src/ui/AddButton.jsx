import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../common/components/LocalizationProvider';
import { useRestriction } from '../common/util/permissions';

// Primary "add" action for page headers. Hidden for read-only users.
const AddButton = ({ to, disabled, label }) => {
  const navigate = useNavigate();
  const t = useTranslation();
  const readonly = useRestriction('readonly');

  if (readonly) {
    return null;
  }
  return (
    <Button
      variant="contained"
      startIcon={<AddIcon />}
      onClick={() => navigate(to)}
      disabled={disabled}
    >
      {label || t('sharedAdd')}
    </Button>
  );
};

export default AddButton;
