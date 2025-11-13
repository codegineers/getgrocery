import models from '../../../models';

export const SubCategoryQuery = (CategoryId) => {
  return models.sequelize.query('SELECT DISTINCT "s"."id", "s"."name"'+
     'FROM "SubCategories" "s" '+
     'JOIN "VendorSubCategories" "v" on "v"."SubCategoryId" = "s"."id"'+
     'WHERE "s"."CategoryId" IN (:CategoryId)'+
     'ORDER BY "s"."name"'
   ,{replacements: {CategoryId:CategoryId}, type: models.sequelize.QueryTypes.SELECT})
}
