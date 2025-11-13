import models from '../../models/index';

export default function(model,attributes) {
  return [
    {
      model: models[model],
      attributes: attributes
    },
    {
      model: models.Item,
      through: {
        attributes: ['updatedAt']
      }
    }
  ]
}
